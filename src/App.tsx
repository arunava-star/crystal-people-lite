import { useEffect, useState, type FormEvent } from "react";
import {
  fetchEmployees,
  fetchCurrentMonthReviews,
  fetchEmployeeReviews,
  saveMonthlyReview,
} from "./lib/employeeService";
import {
  Activity,
  ArrowRight,
  Bell,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Search,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  X,
  Menu,
  type LucideIcon,
} from "lucide-react";

// ==========================================
// 1. TYPES
// ==========================================

type Role = "manager" | "employee";
type Status = "Reviewed" | "Pending";

interface User {
  name: string;
  email: string;
  role: Role;
}

interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  designation: string;
  initials: string;
  score: number;
  status: Status;
  comment?: string;
  quality?: number;
  attendance?: number;
  teamwork?: number;
}

interface Review {
  month: string;
  quality: number;
  attendance: number;
  teamwork: number;
  comment: string;
}

interface CoachInsight {
  summary: string;
  strengths: string[];
  improvement_areas: string[];
  action_plan: string[];
  disclaimer: string;
}

// ==========================================
// 3. DEMO ACCOUNTS
// ==========================================

const demoUsers: User[] = [
  {
    name: "Crystal Manager",
    email: "manager@crystal.com",
    role: "manager",
  },
  {
    name: "Arjun Sharma",
    email: "employee1@crystal.com",
    role: "employee",
  },
  {
    name: "Aditya Singh",
    email: "employee5@crystal.com",
    role: "employee",
  },
];

const avatarColors = [
  "bg-blue-100 text-blue-700",
  "bg-violet-100 text-violet-700",
  "bg-emerald-100 text-emerald-700",
  "bg-orange-100 text-orange-700",
];

// ==========================================
// 5. LOGO
// ==========================================


function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-200">
        <Activity size={23} strokeWidth={2.5} />
      </div>

      <div>
        <h1
          className={`text-lg font-bold tracking-tight ${
            light ? "text-white" : "text-slate-900"
          }`}
        >
          Crystal<span className="text-blue-500">People</span>
        </h1>

        <p className={`text-[10px] font-semibold uppercase tracking-[2px] ${
          light ? "text-slate-400" : "text-slate-400"
        }`}>
          Performance platform
        </p>
      </div>
    </div>
  );
}


// ==========================================
// 6. LOGIN PAGE
// ==========================================

function Login({ onLogin }: { onLogin: (user: User) => void }) {
  const [email, setEmail] = useState("manager@crystal.com");
  const [password, setPassword] = useState("123456");
  const [error, setError] = useState("");

  function handleLogin(event: FormEvent) {
    event.preventDefault();

    const account = demoUsers.find((user) => user.email === email);

    if (!account || password !== "123456") {
      setError("Invalid credentials. Please use a demo account.");
      return;
    }

    setError("");
    onLogin(account);
  }

  return (
    <div className="flex min-h-screen bg-white">
      {/* Left branding section */}

      <section className="hidden w-1/2 flex-col justify-between bg-slate-950 p-12 text-white lg:flex">
        <Logo />

        <div className="max-w-lg">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-blue-200">
            <Sparkles size={15} />
            Smarter performance conversations
          </div>

          <h2 className="text-5xl font-semibold leading-tight tracking-tight text-white">
            Build better teams through
            <span className="text-blue-400">
              {" "}meaningful feedback.
            </span>
          </h2>

          <p className="mt-6 max-w-md leading-7 text-slate-400">
            A simple, thoughtful way to track performance, celebrate progress
            and create a culture of continuous improvement.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <Users className="mb-3 text-blue-400" />
              <p className="text-2xl font-bold">20</p>
              <p className="mt-1 text-xs text-slate-400">Team members</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <TrendingUp className="mb-3 text-emerald-400" />
              <p className="text-2xl font-bold">Monthly</p>
              <p className="mt-1 text-xs text-slate-400">
                Performance reviews
              </p>
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-500">
          © 2026 Crystal People. Internal performance platform.
        </p>
      </section>

      {/* Right login section */}

      <section className="flex flex-1 items-center justify-center bg-slate-50 px-6 py-12">
        <div className="w-full max-w-md">
          <div className="mb-12 lg:hidden">
            <Logo />
          </div>

          <div className="mb-8">
            <p className="mb-3 text-sm font-semibold text-blue-600">
              WELCOME BACK
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              Sign in to your account
            </h2>

            <p className="mt-3 text-sm text-slate-500">
              Enter your credentials to access your workspace.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Email address
              </label>

              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                required
              />
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700"
            >
              Sign in
              <ArrowRight size={17} />
            </button>
          </form>

          <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-blue-700">
              Demo credentials
            </p>

            <button
              type="button"
              onClick={() => {
                setEmail("manager@crystal.com");
                setPassword("123456");
                setError("");
              }}
              className="flex w-full justify-between py-2 text-sm"
            >
              <span className="text-slate-600">Manager account</span>
              <span className="font-semibold text-blue-700">Select</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setEmail("employee1@crystal.com");
                setPassword("123456");
                setError("");
              }}
              className="flex w-full justify-between py-2 text-sm"
            >
              <span className="text-slate-600">Arjun Sharma</span>
              <span className="font-semibold text-blue-700">Select</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setEmail("employee5@crystal.com");
                setPassword("123456");
                setError("");
              }}
              className="flex w-full justify-between py-2 text-sm"
            >
              <span className="text-slate-600">Aditya Singh</span>
              <span className="font-semibold text-blue-700">Select</span>
            </button>

            <p className="mt-2 border-t border-blue-100 pt-3 text-xs text-slate-500">
              Password for all demo accounts: 123456
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

// ==========================================
// 7. SIDEBAR
// ==========================================

function Sidebar({
  user,
  onLogout,
}: {
  user: User;
  onLogout: () => void;
}) {
  return (
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-slate-200 bg-white px-5 py-7 lg:flex">
      <Logo />

      <p className="mb-3 mt-12 px-3 text-[10px] font-bold uppercase tracking-[1.5px] text-slate-400">
        Workspace
      </p>

      <div className="flex items-center gap-3 rounded-xl bg-blue-50 px-3 py-3 text-sm font-semibold text-blue-700">
        <LayoutDashboard size={19} />
        Dashboard
      </div>

      <div className="mt-3 flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-500">
        <CalendarDays size={19} />
        Monthly check-ins
      </div>

      <div className="mt-3 flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-500">
        <MessageSquare size={19} />
        Feedback
      </div>

      {user.role === "manager" && (
        <div className="mt-3 flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-500">
          <Users size={19} />
          Team members
        </div>
      )}

      <div className="mt-auto rounded-2xl bg-slate-50 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-sm font-bold text-blue-700">
            {user.name.split(" ").map((part) => part[0]).join("")}
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-800">
              {user.name}
            </p>
            <p className="text-xs capitalize text-slate-400">
              {user.role}
            </p>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="mt-5 flex w-full items-center gap-2 text-sm text-slate-500 hover:text-red-600"
        >
          <LogOut size={16} />
          Sign out
        </button>
      </div>
    </aside>
  );
}

// ==========================================
// 8. REUSABLE STAT CARD
// ==========================================

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: LucideIcon;
  color: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>

        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={20} />
        </div>
      </div>

      <h3 className="mt-5 text-3xl font-bold tracking-tight text-slate-900">
        {value}
      </h3>

      <p className="mt-2 text-xs text-slate-400">{subtitle}</p>
    </div>
  );
}

// ==========================================
// 9. MANAGER REVIEW MODAL
// ==========================================

function ReviewModal({
  employee,
  onClose,
  onSubmit,
}: {
  employee: Employee;
  onClose: () => void;
  onSubmit: (
    employeeId: string,
    quality: number,
    attendance: number,
    teamwork: number,
    comment: string
  ) => Promise<void>;
}) {
  const [quality, setQuality] = useState(employee.quality ?? 3);
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [attendance, setAttendance] = useState(employee.attendance ?? 3);
  const [teamwork, setTeamwork] = useState(employee.teamwork ?? 3);
  const [comment, setComment] = useState(employee.comment ?? "");

  const fields = [
    {
      label: "Output Quality",
      value: quality,
      set: setQuality,
    },
    {
      label: "Attendance",
      value: attendance,
      set: setAttendance,
    },
    {
      label: "Teamwork",
      value: teamwork,
      set: setTeamwork,
    },
  ];

  async function submit(event: FormEvent) {
    event.preventDefault();

    if (!comment.trim() || saving) return;

    try {
      setSaving(true);
      setSubmitError("");
      await onSubmit(
        employee.id,
        quality,
        attendance,
        teamwork,
        comment.trim()
      );
    } catch (error) {
      console.error("Failed to save review:", error);
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Unable to save the review. Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Monthly check-in
            </p>

            <h3 className="mt-1 text-xl font-bold text-slate-900">
              Review employee
            </h3>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
            aria-label="Close review"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mb-6 rounded-xl bg-slate-50 p-4">
          <p className="font-semibold text-slate-900">
            {employee.name}
          </p>

          <p className="mt-1 text-sm text-slate-500">
            {employee.designation} · {employee.department}
          </p>
        </div>

        <form onSubmit={submit} className="space-y-6">
          {fields.map((field) => (
            <div key={field.label}>
              <div className="mb-3 flex justify-between">
                <label className="text-sm font-semibold text-slate-700">
                  {field.label}
                </label>

                <span className="text-sm font-bold text-blue-600">
                  {field.value} / 5
                </span>
              </div>

              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((score) => (
                  <button
                    type="button"
                    key={score}
                    onClick={() => field.set(score)}
                    className={`flex-1 rounded-lg py-3 text-sm font-bold transition ${
                      field.value === score
                        ? "bg-blue-600 text-white shadow-md shadow-blue-100"
                        : "bg-slate-100 text-slate-600 hover:bg-blue-50"
                    }`}
                  >
                    {score}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Manager feedback
            </label>

            <textarea
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              rows={4}
              required
              placeholder="Write specific, constructive feedback..."
              className="w-full resize-none rounded-xl border border-slate-200 p-4 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
            />
          </div>

          {submitError && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {submitError}
            </p>
          )}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="flex-1 rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "Saving..." : "Submit review"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ==========================================
// 10. MANAGER AI COACH MODAL
// ==========================================

function ManagerCoachModal({
  employee,
  onClose,
}: {
  employee: Employee;
  onClose: () => void;
}) {
  const [history, setHistory] = useState<Review[]>([]);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [coachLoading, setCoachLoading] = useState(false);
  const [error, setError] = useState("");
  const [insight, setInsight] = useState<CoachInsight | null>(null);

  useEffect(() => {
    let isActive = true;

    async function loadHistory() {
      try {
        setHistoryLoading(true);
        setError("");
        const records = await fetchEmployeeReviews(employee.id);
        if (!isActive) return;

        const mapped: Review[] = records.map((record) => {
          const date = new Date(`${record.review_month}T00:00:00`);
          return {
            month: date.toLocaleDateString("en-US", {
              month: "long",
              year: "numeric",
            }),
            quality: record.quality,
            attendance: record.attendance,
            teamwork: record.teamwork,
            comment: record.comment ?? "No manager feedback provided.",
          };
        });
        setHistory(mapped);
      } catch (loadError) {
        if (isActive) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Unable to load this employee's review history."
          );
        }
      } finally {
        if (isActive) setHistoryLoading(false);
      }
    }

    loadHistory();
    return () => {
      isActive = false;
    };
  }, [employee.id]);

  async function generateInsight() {
    if (history.length === 0 || coachLoading) return;

    try {
      setCoachLoading(true);
      setError("");
      setInsight(null);
      const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || "http://localhost:8000").replace(/\/$/, "");
      const response = await fetch(`${apiBaseUrl}/api/coach`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          employee_name: employee.name,
          department: employee.department,
          designation: employee.designation,
          reviews: history.map((review) => ({
            month: review.month,
            quality: review.quality,
            attendance: review.attendance,
            teamwork: review.teamwork,
            comment: review.comment,
          })),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(
          data.detail || "The AI coach could not generate an insight. Please try again."
        );
      }
      setInsight(data as CoachInsight);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to reach the AI coach. Check that the backend is running."
      );
    } finally {
      setCoachLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-600">
              <Sparkles size={17} /> MANAGER AI PERFORMANCE COACH
            </div>
            <h3 className="text-xl font-bold text-slate-900">{employee.name}</h3>
            <p className="mt-1 text-sm text-slate-500">
              {employee.designation} · {employee.department}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close AI coach"
          >
            <X size={20} />
          </button>
        </div>

        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-sm leading-6 text-slate-600">
            Generate a coaching summary from this employee's saved monthly reviews.
            Use the output as a discussion aid, not as a formal performance decision.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-500">
              {historyLoading
                ? "Loading review history..."
                : `${history.length} ${history.length === 1 ? "review" : "reviews"} available`}
            </p>
            <button
              type="button"
              onClick={generateInsight}
              disabled={historyLoading || history.length === 0 || coachLoading}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Sparkles size={16} />
              {coachLoading ? "Analyzing..." : insight ? "Regenerate insights" : "Generate insights"}
            </button>
          </div>
        </div>

        {!historyLoading && history.length === 0 && !error && (
          <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            This employee has no saved reviews yet. Submit a monthly review before generating AI coaching.
          </p>
        )}

        {error && (
          <p role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </p>
        )}

        {coachLoading && (
          <div className="mt-5 flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-700">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-blue-200 border-t-blue-600" />
            Analyzing saved performance reviews...
          </div>
        )}

        {insight && (
          <div className="mt-5 space-y-4">
            <section className="rounded-xl border border-blue-100 bg-blue-50/60 p-5">
              <h4 className="font-bold text-slate-900">Performance summary</h4>
              <p className="mt-2 text-sm leading-6 text-slate-700">{insight.summary}</p>
            </section>
            <div className="grid gap-4 md:grid-cols-2">
              <section className="rounded-xl border border-slate-200 p-5">
                <h4 className="font-bold text-slate-900">Strengths</h4>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
                  {insight.strengths.map((item, index) => <li key={`manager-strength-${index}`}>{item}</li>)}
                </ul>
              </section>
              <section className="rounded-xl border border-slate-200 p-5">
                <h4 className="font-bold text-slate-900">Growth opportunities</h4>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
                  {insight.improvement_areas.map((item, index) => <li key={`manager-growth-${index}`}>{item}</li>)}
                </ul>
              </section>
            </div>
            <section className="rounded-xl border border-slate-200 p-5">
              <h4 className="font-bold text-slate-900">Suggested action plan</h4>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-slate-600">
                {insight.action_plan.map((item, index) => <li key={`manager-action-${index}`}>{item}</li>)}
              </ol>
            </section>
            <p className="text-xs text-slate-500">
              {insight.disclaimer} AI-generated guidance is a coaching aid, not a formal employment decision.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// 10. MANAGER DASHBOARD
// ==========================================

function ManagerDashboard({
  employees,
  onReview,
  onCoach,
}: {
  employees: Employee[];
  onReview: (employee: Employee) => void;
  onCoach: (employee: Employee) => void;
}) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"All" | Status>("All");

  const reviewed = employees.filter(
    (employee) => employee.status === "Reviewed"
  );

  const pending = employees.length - reviewed.length;

  const average = reviewed.length
    ? reviewed.reduce((sum, employee) => sum + employee.score, 0) /
      reviewed.length
    : 0;

  const filtered = employees.filter((employee) => {
    const matchesSearch = `${employee.name} ${employee.department} ${employee.designation}`
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      filter === "All" || employee.status === filter;

    return matchesSearch && matchesStatus;
  });

  return (
    <>
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="mb-2 text-sm font-medium text-blue-600">
            MANAGER WORKSPACE
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Team overview
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Monitor your team's monthly performance and feedback.
          </p>
        </div>

        <div className="rounded-xl bg-white px-4 py-3 text-sm font-semibold text-slate-600 shadow-sm">
          <CalendarDays className="mr-2 inline text-blue-600" size={17} />
          December 2026
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total employees"
          value={String(employees.length)}
          subtitle="Across all departments"
          icon={Users}
          color="bg-blue-50 text-blue-600"
        />

        <StatCard
          title="Reviewed"
          value={String(reviewed.length)}
          subtitle="Completed this month"
          icon={CheckCircle2}
          color="bg-emerald-50 text-emerald-600"
        />

        <StatCard
          title="Pending reviews"
          value={String(pending)}
          subtitle="Awaiting manager feedback"
          icon={CalendarDays}
          color="bg-orange-50 text-orange-600"
        />

        <StatCard
          title="Average score"
          value={average.toFixed(1)}
          subtitle="Out of 5.0"
          icon={TrendingUp}
          color="bg-violet-50 text-violet-600"
        />
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h3 className="font-bold text-slate-900">
              Team members
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Manage monthly employee reviews.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                className="absolute left-3 top-3 text-slate-400"
                size={17}
              />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search employees..."
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 md:w-56"
              />
            </div>

            <select
              value={filter}
              onChange={(event) =>
                setFilter(event.target.value as "All" | Status)
              }
              className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-500"
            >
              <option value="All">All employees</option>
              <option value="Reviewed">Reviewed</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="border-y border-slate-100 text-xs uppercase tracking-wider text-slate-400">
                <th className="py-4 font-semibold">Employee</th>
                <th className="py-4 font-semibold">Department</th>
                <th className="py-4 font-semibold">Score</th>
                <th className="py-4 font-semibold">Status</th>
                <th className="py-4 font-semibold">Action</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((employee, index) => (
                <tr
                  key={employee.id}
                  className="border-b border-slate-50 last:border-0"
                >
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl text-xs font-bold ${
                          avatarColors[index % avatarColors.length]
                        }`}
                      >
                        {employee.initials}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {employee.name}
                        </p>

                        <p className="text-xs text-slate-400">
                          {employee.designation}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 text-sm text-slate-500">
                    {employee.department}
                  </td>

                  <td className="py-4">
                    {employee.status === "Reviewed" ? (
                      <span className="flex items-center gap-1 text-sm font-semibold text-slate-700">
                        <Star
                          size={15}
                          className="fill-amber-400 text-amber-400"
                        />
                        {employee.score.toFixed(1)}
                      </span>
                    ) : (
                      <span className="text-sm text-slate-400">—</span>
                    )}
                  </td>

                  <td className="py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        employee.status === "Reviewed"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-orange-50 text-orange-700"
                      }`}
                    >
                      {employee.status}
                    </span>
                  </td>

                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => onReview(employee)}
                        className="text-sm font-semibold text-blue-600 hover:text-blue-800"
                      >
                        {employee.status === "Reviewed" ? "Update" : "Review"}
                      </button>
                      <button
                        type="button"
                        onClick={() => onCoach(employee)}
                        disabled={employee.status !== "Reviewed"}
                        title={employee.status !== "Reviewed" ? "Submit a review first" : "Generate AI coaching insights"}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-violet-600 hover:text-violet-800 disabled:cursor-not-allowed disabled:text-slate-300"
                      >
                        <Sparkles size={14} /> AI Coach
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <p className="py-10 text-center text-sm text-slate-400">
              No employees found.
            </p>
          )}
        </div>
      </div>
    </>
  );
}

// ==========================================
// 11. EMPLOYEE DASHBOARD
// ==========================================

function EmployeeDashboard({
  employee,
}: {
  employee: Employee;
}) {
  const [history, setHistory] = useState<Review[]>([]);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [historyError, setHistoryError] = useState("");
  const [coachInsight, setCoachInsight] = useState<CoachInsight | null>(null);
  const [coachLoading, setCoachLoading] = useState(false);
  const [coachError, setCoachError] = useState("");

  useEffect(() => {
    let isActive = true;

    async function loadHistory() {
      try {
        setHistoryLoading(true);
        setHistoryError("");

        const records = await fetchEmployeeReviews(employee.id);

        if (!isActive) return;

        const mappedHistory: Review[] = records.map((record) => {
          const date = new Date(`${record.review_month}T00:00:00`);

          return {
            month: date.toLocaleDateString("en-US", {
              month: "long",
              year: "numeric",
            }),
            quality: record.quality,
            attendance: record.attendance,
            teamwork: record.teamwork,
            comment: record.comment ?? "No manager feedback provided.",
          };
        });

        setHistory(mappedHistory);
      } catch (error) {
        console.error("Failed to load employee review history:", error);

        if (isActive) {
          setHistoryError(
            error instanceof Error
              ? error.message
              : "Unable to load your review history."
          );
        }
      } finally {
        if (isActive) setHistoryLoading(false);
      }
    }

    loadHistory();

    return () => {
      isActive = false;
    };
  }, [employee.id]);

  const getAverage = (review: Review) =>
    (review.quality + review.attendance + review.teamwork) / 3;

  const latest = history[0];
  const latestAverage = latest ? getAverage(latest) : 0;
  const previousAverage = history[1] ? getAverage(history[1]) : null;
  const trend =
    previousAverage === null
      ? "—"
      : `${latestAverage - previousAverage >= 0 ? "+" : ""}${(latestAverage - previousAverage).toFixed(1)}`;

  async function generateCoachInsight() {
    if (history.length === 0) {
      setCoachError("A performance review is required before the AI coach can analyze your progress.");
      return;
    }

    setCoachLoading(true);
    setCoachError("");
    setCoachInsight(null);

    try {
      const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || "http://localhost:8000").replace(/\/$/, "");
      const response = await fetch(`${apiBaseUrl}/api/coach`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          employee_name: employee.name,
          department: employee.department,
          designation: employee.designation,
          reviews: history.map((review) => ({
            month: review.month,
            quality: review.quality,
            attendance: review.attendance,
            teamwork: review.teamwork,
            comment: review.comment,
          })),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.detail || "The AI coach could not generate an insight. Please try again.");
      }

      setCoachInsight(data as CoachInsight);
    } catch (error) {
      setCoachError(
        error instanceof Error
          ? error.message
          : "Unable to reach the AI coach. Check that the backend is running."
      );
    } finally {
      setCoachLoading(false);
    }
  }

  return (
    <>
      <div className="mb-8">
        <p className="mb-2 text-sm font-medium text-blue-600">
          YOUR PERFORMANCE
        </p>

        <h2 className="text-2xl font-bold text-slate-900">
          Welcome back, {employee.name.split(" ")[0]}!
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Here's a look at your recent performance and feedback.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          title="Latest average"
          value={latest ? latestAverage.toFixed(1) : "—"}
          subtitle="Out of 5.0"
          icon={Star}
          color="bg-amber-50 text-amber-600"
        />

        <StatCard
          title="Reviews received"
          value={String(history.length)}
          subtitle="Your review history"
          icon={ClipboardCheck}
          color="bg-blue-50 text-blue-600"
        />

        <StatCard
          title="Performance trend"
          value={trend}
          subtitle={previousAverage === null ? "Needs two reviews to compare" : "Change from previous month"}
          icon={TrendingUp}
          color="bg-emerald-50 text-emerald-600"
        />
      </div>

      <section className="mt-8 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-blue-100">
              <Sparkles size={18} />
              <span className="text-sm font-semibold">AI PERFORMANCE COACH</span>
            </div>
            <h3 className="mt-4 text-xl font-bold">Turn feedback into your next step.</h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">
              Get practical strengths, improvement areas and an action plan based on your saved monthly reviews.
            </p>
          </div>

          <button
            type="button"
            onClick={generateCoachInsight}
            disabled={coachLoading || historyLoading || history.length === 0}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-blue-700 shadow-sm transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Sparkles size={16} />
            {coachLoading ? "Analyzing..." : coachInsight ? "Regenerate insights" : "Generate my insights"}
          </button>
        </div>

        {history.length === 0 && !historyLoading && (
          <p className="mt-4 rounded-xl border border-white/20 bg-white/10 p-3 text-sm text-blue-100">
            Submit your first monthly review to unlock personalized AI coaching.
          </p>
        )}

        {coachError && (
          <p role="alert" className="mt-4 rounded-xl border border-red-200/40 bg-red-950/20 p-3 text-sm text-white">
            {coachError}
          </p>
        )}

        {coachLoading && (
          <p className="mt-4 text-sm text-blue-100">Reviewing your saved performance history...</p>
        )}

        {coachInsight && (
          <div className="mt-6 space-y-4 rounded-2xl border border-white/20 bg-white/10 p-5">
            <div>
              <h4 className="font-bold">Your performance summary</h4>
              <p className="mt-2 text-sm leading-6 text-blue-50">{coachInsight.summary}</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl bg-white/10 p-4">
                <h5 className="font-semibold">Strengths</h5>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-blue-50">
                  {coachInsight.strengths.map((item, index) => <li key={`strength-${index}`}>{item}</li>)}
                </ul>
              </div>
              <div className="rounded-xl bg-white/10 p-4">
                <h5 className="font-semibold">Growth opportunities</h5>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-blue-50">
                  {coachInsight.improvement_areas.map((item, index) => <li key={`growth-${index}`}>{item}</li>)}
                </ul>
              </div>
            </div>

            <div className="rounded-xl bg-white/10 p-4">
              <h5 className="font-semibold">Your action plan</h5>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-blue-50">
                {coachInsight.action_plan.map((item, index) => <li key={`action-${index}`}>{item}</li>)}
              </ol>
            </div>

            <p className="text-xs text-blue-200">{coachInsight.disclaimer}</p>
          </div>
        )}

        <p className="mt-4 text-xs text-blue-200">
          AI-generated guidance is a coaching aid, not a formal employment decision or objective performance rating.
        </p>
      </section>

      <div className="mt-8">
        <div className="mb-5">
          <h3 className="font-bold text-slate-900">
            Performance timeline
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Your monthly check-ins and manager feedback.
          </p>
        </div>

        {historyLoading ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            Loading your review history...
          </div>
        ) : historyError ? (
          <div className="rounded-2xl border border-red-100 bg-white p-6 text-sm text-red-600">
            Unable to load review history: {historyError}
          </div>
        ) : history.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <ClipboardCheck className="mx-auto mb-3 text-slate-400" size={28} />
            <h4 className="font-semibold text-slate-800">No reviews yet</h4>
            <p className="mt-2 text-sm text-slate-500">
              Your monthly performance reviews and manager feedback will appear here once submitted.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {history.map((review) => {
              const score = getAverage(review);

              return (
                <div
                  key={review.month}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                        <CalendarDays size={19} />
                      </div>

                      <div>
                        <h4 className="font-bold text-slate-900">
                          {review.month}
                        </h4>
                        <p className="text-xs text-slate-400">Monthly check-in</p>
                      </div>
                    </div>

                    <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-sm font-bold text-emerald-700">
                      {score.toFixed(1)} / 5.0
                    </span>
                  </div>

                  <div className="my-6 grid grid-cols-3 gap-3">
                    {[
                      ["Output Quality", review.quality],
                      ["Attendance", review.attendance],
                      ["Teamwork", review.teamwork],
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-xl bg-slate-50 p-3">
                        <p className="text-xs text-slate-500">{label}</p>
                        <p className="mt-2 text-xl font-bold text-slate-900">
                          {value}
                          <span className="text-sm font-normal text-slate-400">/5</span>
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl border border-slate-100 p-4">
                    <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                      <MessageSquare size={16} className="text-blue-600" />
                      Manager feedback
                    </div>
                    <p className="text-sm leading-6 text-slate-500">
                      {review.comment}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

// ==========================================
// 12. MAIN APPLICATION
// ==========================================

export default function App() {

  const [user, setUser] = useState<User | null>(null);

  const [employees, setEmployees] = useState<Employee[]>([]);
  const [employeesLoading, setEmployeesLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [selectedEmployee, setSelectedEmployee] =
    useState<Employee | null>(null);
  const [selectedCoachEmployee, setSelectedCoachEmployee] =
    useState<Employee | null>(null);

  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    let isActive = true;

    async function loadEmployees() {
      try {
        setEmployeesLoading(true);
        setLoadError("");

        const [employeeRecords, reviewRecords] = await Promise.all([
          fetchEmployees(),
          fetchCurrentMonthReviews(),
        ]);

        if (!isActive) return;

        const reviewMap = new Map(
          reviewRecords.map((review) => [review.employee_id, review])
        );

        const mappedEmployees: Employee[] = employeeRecords.map((record) => {
          const review = reviewMap.get(record.id);

          return {
            id: record.id,
            name: record.name,
            email: record.email,
            department: record.department,
            designation: record.designation,
            initials: record.name
              .split(" ")
              .map((part) => part[0] ?? "")
              .join(""),
            score: review
              ? (review.quality + review.attendance + review.teamwork) / 3
              : 0,
            status: review ? "Reviewed" : "Pending",
            quality: review?.quality,
            attendance: review?.attendance,
            teamwork: review?.teamwork,
            comment: review?.comment ?? undefined,
          };
        });

        setEmployees(mappedEmployees);
      } catch (error) {
        console.error("Failed to load employees:", error);

        if (isActive) {
          setLoadError(
            error instanceof Error ? error.message : "Unable to load employees."
          );
        }
      } finally {
        if (isActive) {
          setEmployeesLoading(false);
        }
      }
    }

    loadEmployees();

    return () => {
      isActive = false;
    };
  }, []);

  async function handleReview(
    employeeId: string,
    quality: number,
    attendance: number,
    teamwork: number,
    comment: string
  ): Promise<void> {
    // Save to Supabase first. Do not update the dashboard unless the save succeeds.
    await saveMonthlyReview(
      employeeId,
      quality,
      attendance,
      teamwork,
      comment
    );

    const score = (quality + attendance + teamwork) / 3;

    setEmployees((previous) =>
      previous.map((employee) =>
        employee.id === employeeId
          ? {
              ...employee,
              score,
              status: "Reviewed",
              quality,
              attendance,
              teamwork,
              comment,
            }
          : employee
      )
    );

    setSelectedEmployee(null);
  }

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  if (employeesLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-sm font-medium text-slate-500">
          Loading your workspace...
        </p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
        <div className="max-w-md rounded-2xl border border-red-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Unable to load employees
          </h2>
          <p className="mt-2 text-sm text-red-600">{loadError}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-5 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  const currentEmployee =
    employees.find((employee) => employee.email === user.email) ??
    (user.role === "manager" ? employees[0] : undefined);

  if (user.role === "employee" && !currentEmployee) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
        <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Employee profile not found
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            This demo account does not match an employee record in the database.
          </p>
          <button
            onClick={() => setUser(null)}
            className="mt-5 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white"
          >
            Back to sign in
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar
        user={user}
        onLogout={() => {
          setUser(null);
          setSelectedEmployee(null);
        }}
      />

      {/* Mobile menu */}

      {mobileMenu && (
        <div className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden">
          <div className="h-full w-72 bg-white p-6">
            <div className="mb-10 flex items-center justify-between">
              <Logo />

              <button
                onClick={() => setMobileMenu(false)}
                aria-label="Close menu"
              >
                <X />
              </button>
            </div>

            <p className="mb-4 text-sm font-semibold text-blue-700">
              {user.role === "manager"
                ? "Manager workspace"
                : "Employee workspace"}
            </p>

            <button
              onClick={() => {
                setUser(null);
                setMobileMenu(false);
              }}
              className="mt-5 flex items-center gap-2 text-sm text-red-600"
            >
              <LogOut size={17} />
              Sign out
            </button>
          </div>
        </div>
      )}

      {/* Main workspace */}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-10 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-6 backdrop-blur-md md:px-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenu(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={21} />
            </button>

            <div>
              <p className="text-sm font-semibold text-slate-800">
                {user.role === "manager"
                  ? "Manager workspace"
                  : "Employee workspace"}
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Crystal People / Dashboard
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-500" />
            </button>

            <div className="hidden items-center gap-2 border-l border-slate-200 pl-4 sm:flex">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                {user.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-800">
                  {user.name}
                </p>

                <p className="text-xs capitalize text-slate-400">
                  {user.role}
                </p>
              </div>

              <ChevronRight size={15} className="text-slate-400" />
            </div>

            <button
              onClick={() => {
                setUser(null);
                setSelectedEmployee(null);
              }}
              className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
              aria-label="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        </header>

        <main className="mx-auto max-w-[1500px] p-6 md:p-10">
          {user.role === "manager" ? (
            <ManagerDashboard
              employees={employees}
              onReview={setSelectedEmployee}
              onCoach={setSelectedCoachEmployee}
            />
          ) : (
            <EmployeeDashboard employee={currentEmployee!} />
          )}

          <footer className="mt-12 border-t border-slate-200 py-6 text-center text-xs text-slate-400">
            © 2026 Crystal People · Monthly Performance Management
          </footer>
        </main>
      </div>

      {/* Review modal */}

      {selectedEmployee && (
        <ReviewModal
          employee={selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
          onSubmit={handleReview}
        />
      )}

      {selectedCoachEmployee && (
        <ManagerCoachModal
          employee={selectedCoachEmployee}
          onClose={() => setSelectedCoachEmployee(null)}
        />
      )}
    </div>
  );
}