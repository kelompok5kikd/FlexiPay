import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/current-user";
import { createUserSubscription, listUserSubscriptions } from "@/lib/subscriptions";

const privateNoStore = { "Cache-Control": "private, no-store, max-age=0" };
const cycles = new Set(["weekly", "monthly", "yearly"]);

function validDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function parseInput(body: unknown) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const input = body as Record<string, unknown>;
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const amount = input.amount;
  const billingCycle = input.billingCycle;
  const reminderDaysBefore = input.reminderDaysBefore;
  const reminderEnabled = input.reminderEnabled;
  if (name.length < 2 || name.length > 100 || typeof amount !== "number" || !Number.isSafeInteger(amount) || amount <= 0
    || typeof billingCycle !== "string" || !cycles.has(billingCycle) || !validDate(input.nextBillingDate)
    || typeof reminderDaysBefore !== "number" || !Number.isInteger(reminderDaysBefore) || reminderDaysBefore < 0 || reminderDaysBefore > 30
    || typeof reminderEnabled !== "boolean") return null;
  return { name, amount, billingCycle: billingCycle as "weekly" | "monthly" | "yearly", nextBillingDate: input.nextBillingDate, reminderDaysBefore, reminderEnabled };
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Silakan login untuk melihat langganan." }, { status: 401, headers: privateNoStore });
  try {
    return NextResponse.json({ subscriptions: await listUserSubscriptions(user.id) }, { headers: privateNoStore });
  } catch (error) {
    console.error("Gagal memuat langganan nasabah:", error);
    return NextResponse.json({ error: "Langganan belum dapat dimuat." }, { status: 500, headers: privateNoStore });
  }
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Silakan login untuk mencatat langganan." }, { status: 401, headers: privateNoStore });
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Data langganan tidak valid." }, { status: 400, headers: privateNoStore }); }
  const input = parseInput(body);
  if (!input) return NextResponse.json({ error: "Lengkapi nama, nominal, siklus, tanggal, dan pengaturan pengingat." }, { status: 400, headers: privateNoStore });
  try {
    await createUserSubscription({ ...input, userId: user.id });
    return NextResponse.json({ subscriptions: await listUserSubscriptions(user.id) }, { status: 201, headers: privateNoStore });
  } catch (error) {
    console.error("Gagal menyimpan langganan nasabah:", error);
    return NextResponse.json({ error: "Langganan belum dapat disimpan." }, { status: 500, headers: privateNoStore });
  }
}
