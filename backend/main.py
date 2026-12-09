import os
from typing import List

import httpx
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
GROQ_MODEL = os.getenv("GROQ_MODEL", "openai/gpt-oss-120b")
GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions"

app = FastAPI(title="Crystal People AI Coach", version="1.0.0")

allowed_origins = [
    origin.strip()
    for origin in os.getenv("FRONTEND_ORIGINS", "http://localhost:5173").split(",")
    if origin.strip()
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


class ReviewInput(BaseModel):
    month: str = Field(min_length=1, max_length=40)
    quality: int = Field(ge=1, le=5)
    attendance: int = Field(ge=1, le=5)
    teamwork: int = Field(ge=1, le=5)
    comment: str = Field(default="", max_length=2000)


class CoachRequest(BaseModel):
    employee_name: str = Field(min_length=1, max_length=100)
    department: str = Field(min_length=1, max_length=100)
    designation: str = Field(min_length=1, max_length=100)
    reviews: List[ReviewInput] = Field(min_length=1, max_length=24)


@app.get("/health")
async def health():
    return {"status": "ok", "service": "crystal-people-ai-coach"}


@app.post("/api/coach")
async def generate_coach_insight(payload: CoachRequest):
    if not GROQ_API_KEY:
        raise HTTPException(
            status_code=503,
            detail="GROQ_API_KEY is missing. Add it to backend/.env and restart the API.",
        )

    # Oldest-to-newest makes trend interpretation easier for the model.
    reviews = list(reversed(payload.reviews))
    review_lines = []
    for review in reviews:
        average = (review.quality + review.attendance + review.teamwork) / 3
        review_lines.append(
            f"- {review.month}: Output quality {review.quality}/5; "
            f"Attendance {review.attendance}/5; Teamwork {review.teamwork}/5; "
            f"average {average:.2f}/5; manager feedback: {review.comment or 'No comment provided.'}"
        )

    system_prompt = """
You are Crystal People's supportive employee performance coach.
Use only the supplied review data. Do not invent achievements, causes, incidents,
or trends. Be specific, balanced, respectful, and practical. Treat ratings as
manager-provided indicators, not objective truth. Do not make hiring, firing,
promotion, compensation, or disciplinary recommendations. Do not infer sensitive
personal traits. If there is only one review, explicitly say that a trend cannot
yet be established. Return valid JSON with exactly these keys:
summary (string), strengths (array of 2-3 short strings),
improvement_areas (array of 1-3 short strings),
action_plan (array of 3 practical and measurable actions),
disclaimer (short string stating that this is AI-generated coaching guidance).
"""
    user_prompt = f"""
Employee: {payload.employee_name}
Department: {payload.department}
Designation: {payload.designation}

Monthly reviews (oldest to newest):
{chr(10).join(review_lines)}

Create a concise, encouraging coaching summary based only on these records.
"""

    request_body = {
        "model": GROQ_MODEL,
        "messages": [
            {"role": "system", "content": system_prompt.strip()},
            {"role": "user", "content": user_prompt.strip()},
        ],
        "temperature": 0.3,
        "max_completion_tokens": 900,
        "response_format": {"type": "json_object"},
    }

    try:
        async with httpx.AsyncClient(timeout=45.0) as client:
            response = await client.post(
                GROQ_API_URL,
                headers={
                    "Authorization": f"Bearer {GROQ_API_KEY}",
                    "Content-Type": "application/json",
                },
                json=request_body,
            )
    except httpx.TimeoutException:
        raise HTTPException(status_code=504, detail="The AI service timed out. Please try again.")
    except httpx.RequestError:
        raise HTTPException(status_code=502, detail="Could not connect to the Groq AI service.")

    if response.status_code >= 400:
        try:
            provider_message = response.json().get("error", {}).get("message", "Groq request failed.")
        except Exception:
            provider_message = "Groq request failed."
        raise HTTPException(status_code=502, detail=provider_message[:500])

    try:
        content = response.json()["choices"][0]["message"]["content"]
        import json
        result = json.loads(content)
        return {
            "summary": str(result.get("summary", "")),
            "strengths": [str(item) for item in result.get("strengths", [])][:3],
            "improvement_areas": [str(item) for item in result.get("improvement_areas", [])][:3],
            "action_plan": [str(item) for item in result.get("action_plan", [])][:4],
            "disclaimer": str(result.get("disclaimer", "AI-generated coaching guidance; discuss feedback with your manager.")),
        }
    except (KeyError, ValueError, TypeError):
        raise HTTPException(status_code=502, detail="The AI service returned an unexpected response. Please try again.")
