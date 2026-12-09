
import { supabase } from "./supabase";

// Database employee record
export interface EmployeeRecord {
  id: string;
  name: string;
  email: string;
  department: string;
  designation: string;
}

// Database monthly review record
export interface MonthlyReviewRecord {
  id: string;
  employee_id: string;
  review_month: string;
  quality: number;
  attendance: number;
  teamwork: number;
  comment: string | null;
  created_at: string;
  updated_at: string;
}

// Get the first day of the current month (YYYY-MM-DD)
export function getCurrentReviewMonth(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");

  return `${year}-${month}-01`;
}

// Fetch all employees
export async function fetchEmployees(): Promise<EmployeeRecord[]> {
  const { data, error } = await supabase
    .from("employees")
    .select("id, name, email, department, designation")
    .order("name", { ascending: true });

  if (error) {
    throw error;
  }

  return data ?? [];
}

// Fetch all reviews for the current month
export async function fetchCurrentMonthReviews(): Promise<MonthlyReviewRecord[]> {
  const { data, error } = await supabase
    .from("monthly_reviews")
    .select("*")
    .eq("review_month", getCurrentReviewMonth());

  if (error) {
    throw error;
  }

  return data ?? [];
}

// Fetch review history for one employee
export async function fetchEmployeeReviews(
  employeeId: string
): Promise<MonthlyReviewRecord[]> {
  const { data, error } = await supabase
    .from("monthly_reviews")
    .select("*")
    .eq("employee_id", employeeId)
    .order("review_month", { ascending: false });

  if (error) {
    throw error;
  }

  return data ?? [];
}

// Create or update an employee's monthly review
export async function saveMonthlyReview(
  employeeId: string,
  quality: number,
  attendance: number,
  teamwork: number,
  comment: string
): Promise<MonthlyReviewRecord> {
  const { data, error } = await supabase
    .from("monthly_reviews")
    .upsert(
      {
        employee_id: employeeId,
        review_month: getCurrentReviewMonth(),
        quality,
        attendance,
        teamwork,
        comment,
        updated_at: new Date().toISOString(),
      },
      {
        onConflict: "employee_id,review_month",
      }
    )
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}
