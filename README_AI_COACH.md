# Crystal People AI Performance Coach

## 1. Backend setup

Open a second terminal and enter the project directory:

```bash
cd crystal-people
mkdir -p backend
```

Copy the supplied `backend` folder into the project root, then:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
```

Open `backend/.env` and replace `your_groq_api_key_here` with your Groq API key.
Do not add this key to a `VITE_*` variable or to frontend source code.

Start the API:

```bash
uvicorn main:app --reload --port 8000
```

Check `http://localhost:8000/health`. It should return a JSON status response.

## 2. Frontend setup

In another terminal, from the `crystal-people` project root, add this line to `.env.local`:

```env
VITE_API_BASE_URL=http://localhost:8000
```

Restart Vite after changing environment variables:

```bash
npm run dev
```

Use the employee demo account that has a saved review (Aditya Singh) and click
**Generate my insights** in the AI Performance Coach section.

## 3. Model

The backend defaults to `openai/gpt-oss-120b`, a current Groq production model.
You can change `GROQ_MODEL` in `backend/.env` if your Groq account has access
to another supported model.

## Important security notes

- The Groq API key stays on the backend and is never sent to the browser.
- This assignment currently uses demo logins, not real authentication. The
  endpoint accepts review data from the frontend, so this is suitable for a
  local demo only. Before production, authenticate users and have the backend
  retrieve the employee's reviews from Supabase using a verified identity.
- Employee review comments are sent to Groq to generate the coaching response.
  Use only data you are authorized to process and disclose this AI processing
  to employees. Do not send sensitive personal information.
- AI output is coaching assistance only. It must not be used as the sole basis
  for employment decisions.
