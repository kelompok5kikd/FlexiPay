import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/current-user";
import { deleteUserSubscription, updateUserSubscription } from "@/lib/subscriptions";

const privateNoStore = { "Cache-Control": "private, no-store, max-age=0" };
const cycles = new Set(["weekly", "monthly", "yearly"]);
const statuses = new Set(["active", "inactive"]);

function validDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Silakan login untuk mengubah langganan." }, { status: 401, headers: privateNoStore });
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Data langganan tidak valid." }, { status: 400, headers: privateNoStore }); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return NextResponse.json({ error: "Data langganan tidak valid." }, { status: 400, headers: privateNoStore });
  const input = body as Record<string, unknown>;
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const amount = input.amount;
  const billingCycle = input.billingCycle;
  const reminderDaysBefore = input.reminderDaysBefore;
  const reminderEnabled = input.reminderEnabled;
  const status = input.status;
  if (name.length < 2 || name.length > 100 || typeof amount !== "number" || !Number.isSafeInteger(amount) || amount <= 0
    || typeof billingCycle !== "string" || !cycles.has(billingCycle) || !validDate(input.nextBillingDate)
    || typeof reminderDaysBefore !== "number" || !Number.isInteger(reminderDaysBefore) || reminderDaysBefore < 0 || reminderDaysBefore > 30
    || typeof reminderEnabled !== "boolean" || typeof status !== "string" || !statuses.has(status)) {
    return NextResponse.json({ error: "Data langganan tidak valid." }, { status: 400, headers: privateNoStore });
  }
  try {
    const { id } = await params;
    const updated = await updateUserSubscription({
      userId: user.id,
      subscriptionId: id,
      name,
      amount,
      billingCycle: billingCycle as "weekly" | "monthly" | "yearly",
      nextBillingDate: input.nextBillingDate,
      reminderDaysBefore,
      reminderEnabled,
      status: status as "active" | "inactive",
    });
    if (!updated) return NextResponse.json({ error: "Langganan tidak ditemukan." }, { status: 404, headers: privateNoStore });
    return NextResponse.json({ message: "Langganan diperbarui." }, { headers: privateNoStore });
  } catch (error) {
    console.error("Gagal memperbarui langganan nasabah:", error);
    return NextResponse.json({ error: "Langganan belum dapat diperbarui." }, { status: 500, headers: privateNoStore });
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Silakan login untuk menghapus langganan." }, { status: 401, headers: privateNoStore });
  try {
    const { id } = await params;
    const deleted = await deleteUserSubscription(user.id, id);
    if (!deleted) return NextResponse.json({ error: "Langganan tidak ditemukan." }, { status: 404, headers: privateNoStore });
    return NextResponse.json({ message: "Langganan dihapus." }, { headers: privateNoStore });
  } catch (error) {
    console.error("Gagal menghapus langganan nasabah:", error);
    return NextResponse.json({ error: "Langganan belum dapat dihapus." }, { status: 500, headers: privateNoStore });
  }
}
