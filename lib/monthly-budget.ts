import "server-only";
import { randomUUID } from "node:crypto";
import { getUserExpenseAnalytics } from "@/lib/commerce-db";
import { execute, queryOne } from "@/lib/postgres";

type BudgetRow = {
  period_start: string;
  period_end: string;
  total_amount: number | string;
  updated_at: string;
};

export type MonthlyBudgetSummary = {
  month: string;
  budget: {
    amount: number;
    periodStart: string;
    periodEnd: string;
    updatedAt: string;
  } | null;
  spending: {
    totalAmount: number;
    transactionCount: number;
    averagePerDay: number;
    categories: { name: string; amount: number; count: number }[];
  };
  isCurrentMonth: boolean;
  daysInMonth: number;
  elapsedDays: number;
};

export function isBudgetMonth(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  return Boolean(match && Number(match[1]) >= 1000 && Number(match[2]) >= 1 && Number(match[2]) <= 12);
}

export function getCurrentJakartaMonth() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
  }).formatToParts(new Date());
  const value = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${value("year")}-${value("month")}`;
}

function getMonthPeriod(month: string) {
  const [yearText, monthText] = month.split("-");
  const year = Number(yearText);
  const monthNumber = Number(monthText);
  const lastDay = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  return {
    start: `${month}-01`,
    end: `${month}-${String(lastDay).padStart(2, "0")}`,
    daysInMonth: lastDay,
  };
}

export async function getUserMonthlyBudgetSummary(userId: string, month: string): Promise<MonthlyBudgetSummary> {
  if (!isBudgetMonth(month)) throw new Error("Bulan anggaran tidak valid.");
  const period = getMonthPeriod(month);
  const [row, analytics] = await Promise.all([
    queryOne<BudgetRow>(`
      SELECT period_start::text AS period_start, period_end::text AS period_end,
        total_amount, updated_at
      FROM monthly_budgets
      WHERE user_id = $1 AND period_start = $2::date
    `, [userId, period.start]),
    getUserExpenseAnalytics(userId, "month", month),
  ]);
  const currentMonth = getCurrentJakartaMonth();
  const jakartaToday = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Jakarta",
    day: "2-digit",
  }).format(new Date());
  const elapsedDays = month === currentMonth
    ? Number(jakartaToday)
    : month < currentMonth
      ? period.daysInMonth
      : 0;

  return {
    month,
    budget: row ? {
      amount: Number(row.total_amount),
      periodStart: row.period_start,
      periodEnd: row.period_end,
      updatedAt: row.updated_at,
    } : null,
    spending: {
      totalAmount: analytics.totalAmount,
      transactionCount: analytics.transactionCount,
      averagePerDay: analytics.averagePerDay,
      categories: analytics.categories,
    },
    isCurrentMonth: month === currentMonth,
    daysInMonth: period.daysInMonth,
    elapsedDays,
  };
}

export async function saveUserMonthlyBudget(userId: string, month: string, amount: number) {
  if (!isBudgetMonth(month)) throw new Error("Bulan anggaran tidak valid.");
  if (!Number.isSafeInteger(amount) || amount <= 0) throw new Error("Nominal anggaran harus berupa bilangan bulat positif.");
  const period = getMonthPeriod(month);
  await execute(`
    INSERT INTO monthly_budgets (id, user_id, period_start, period_end, total_amount)
    VALUES ($1, $2, $3::date, $4::date, $5)
    ON CONFLICT (user_id, period_start) DO UPDATE SET
      period_end = EXCLUDED.period_end,
      total_amount = EXCLUDED.total_amount,
      updated_at = EXCLUDED.updated_at
  `, [randomUUID(), userId, period.start, period.end, amount]);
}
