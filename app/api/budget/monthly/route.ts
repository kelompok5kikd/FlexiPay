import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/current-user";
import {
  getCurrentJakartaMonth,
  getUserMonthlyBudgetSummary,
  isBudgetMonth,
  saveUserMonthlyBudget,
} from "@/lib/monthly-budget";

const privateNoStore = { "Cache-Control": "private, no-store, max-age=0" };

export async function GET(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan login untuk melihat anggaran bulanan." }, { status: 401, headers: privateNoStore });
  }

  const requestedMonth = new URL(request.url).searchParams.get("month") ?? getCurrentJakartaMonth();
  if (!isBudgetMonth(requestedMonth)) {
    return NextResponse.json({ error: "Bulan anggaran tidak valid." }, { status: 400, headers: privateNoStore });
  }

  try {
    const summary = await getUserMonthlyBudgetSummary(user.id, requestedMonth);
    return NextResponse.json({ summary }, { headers: privateNoStore });
  } catch (error) {
    console.error("Gagal memuat anggaran bulanan nasabah.", error);
    return NextResponse.json({ error: "Anggaran bulanan belum dapat dimuat. Silakan coba lagi." }, { status: 500, headers: privateNoStore });
  }
}

export async function PUT(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan login untuk mengatur anggaran bulanan." }, { status: 401, headers: privateNoStore });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Data anggaran tidak valid." }, { status: 400, headers: privateNoStore });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Data anggaran tidak valid." }, { status: 400, headers: privateNoStore });
  }

  const input = body as Record<string, unknown>;
  if (!isBudgetMonth(input.month)) {
    return NextResponse.json({ error: "Pilih bulan anggaran yang valid." }, { status: 400, headers: privateNoStore });
  }
  if (typeof input.amount !== "number" || !Number.isSafeInteger(input.amount) || input.amount <= 0) {
    return NextResponse.json({ error: "Nominal anggaran harus lebih dari Rp0 dan berupa bilangan bulat." }, { status: 400, headers: privateNoStore });
  }

  try {
    await saveUserMonthlyBudget(user.id, input.month, input.amount);
    const summary = await getUserMonthlyBudgetSummary(user.id, input.month);
    return NextResponse.json({ summary }, { headers: privateNoStore });
  } catch (error) {
    console.error("Gagal menyimpan anggaran bulanan nasabah.", error);
    return NextResponse.json({ error: "Anggaran belum dapat disimpan. Silakan coba lagi." }, { status: 500, headers: privateNoStore });
  }
}
