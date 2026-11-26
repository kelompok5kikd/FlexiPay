import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getUserForSession } from "@/lib/auth-db";
import { getUserExpenseAnalytics, type ExpenseAnalyticsPeriod } from "@/lib/commerce-db";

const privateNoStore = { "Cache-Control": "private, no-store, max-age=0" };

function isExpenseAnalyticsPeriod(value: string | null): value is ExpenseAnalyticsPeriod {
  return value === "day" || value === "week" || value === "month";
}

export async function GET(request: Request) {
  const session = await cookies();
  const user = await getUserForSession(session.get("flexipay_session")?.value);
  if (!user) {
    return NextResponse.json({ error: "Silakan login untuk melihat analisis pengeluaran." }, { status: 401, headers: privateNoStore });
  }

  const period = new URL(request.url).searchParams.get("period");
  if (!isExpenseAnalyticsPeriod(period)) {
    return NextResponse.json({ error: "Periode analisis tidak valid." }, { status: 400, headers: privateNoStore });
  }

  try {
    const analytics = await getUserExpenseAnalytics(user.id, period);
    return NextResponse.json({ analytics }, { headers: privateNoStore });
  } catch (error) {
    console.error("Gagal memuat analisis pengeluaran nasabah.", error);
    return NextResponse.json({ error: "Analisis pengeluaran belum dapat dimuat. Silakan coba lagi." }, { status: 500, headers: privateNoStore });
  }
}
