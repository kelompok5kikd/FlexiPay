import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getUserForSession } from "@/lib/auth-db";
import { getUserCommerceOrders } from "@/lib/commerce-db";

const orderTypes = new Set(["product", "rental"]);
const statuses = new Set(["confirmed", "processing", "completed", "cancelled"]);

function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export async function GET(request: Request) {
  const jar = await cookies();
  const user = await getUserForSession(jar.get("flexipay_session")?.value);
  if (!user) return NextResponse.json({ error: "Silakan login." }, { status: 401 });

  const params = new URL(request.url).searchParams;
  const fromDate = params.get("from") ?? undefined;
  const toDate = params.get("to") ?? undefined;
  const orderType = params.get("type") ?? undefined;
  const status = params.get("status") ?? undefined;

  if (
    (fromDate && !isValidDate(fromDate)) ||
    (toDate && !isValidDate(toDate)) ||
    (fromDate && toDate && fromDate > toDate) ||
    (orderType && !orderTypes.has(orderType)) ||
    (status && !statuses.has(status))
  ) {
    return NextResponse.json({ error: "Filter transaksi tidak valid. Periksa tanggal, jenis, dan status." }, { status: 400 });
  }

  const orders = await getUserCommerceOrders(user.id, {
    fromDate,
    toDate,
    orderType: orderType as "product" | "rental" | undefined,
    status: status as "confirmed" | "processing" | "completed" | "cancelled" | undefined,
  });
  return NextResponse.json({ orders });
}
