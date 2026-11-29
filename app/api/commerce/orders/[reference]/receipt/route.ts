import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getUserForSession } from "@/lib/auth-db";
import { getUserCommerceOrder } from "@/lib/commerce-db";

const receiptStatuses = new Set(["confirmed", "processing", "completed"]);
const statusLabels: Record<string, string> = {
  confirmed: "Terkonfirmasi",
  processing: "Diproses",
  completed: "Selesai",
};

function safeText(value: unknown) {
  return String(value ?? "—").replace(/[\u0000-\u001f\u007f]/g, " ").trim() || "—";
}

function money(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ reference: string }> },
) {
  const jar = await cookies();
  const user = await getUserForSession(jar.get("flexipay_session")?.value);
  if (!user) return NextResponse.json({ error: "Silakan login." }, { status: 401 });

  const { reference } = await params;
  const order = await getUserCommerceOrder(user.id, reference);
  if (!order) return NextResponse.json({ error: "Transaksi tidak ditemukan." }, { status: 404 });
  if (!receiptStatuses.has(order.status)) {
    return NextResponse.json({ error: "Catatan transaksi hanya tersedia untuk transaksi yang terkonfirmasi, diproses, atau selesai." }, { status: 409 });
  }

  const owner = order.owner as Record<string, unknown> | null;
  const itemDescription = order.orderType === "rental" && owner?.name
    ? `${safeText(order.itemName)} · Pemilik: ${safeText(owner.name)}`
    : safeText(order.itemName);
  const lines = [
    "FLEXIPAY — CATATAN TRANSAKSI",
    "",
    "Dokumen ini adalah catatan transaksi FlexiPay, bukan bukti pembayaran eksternal.",
    "",
    `Referensi: ${safeText(order.referenceNumber)}`,
    `Tanggal: ${new Intl.DateTimeFormat("id-ID", {
      dateStyle: "long",
      timeStyle: "short",
      timeZone: "Asia/Jakarta",
    }).format(new Date(order.createdAt))} WIB`,
    `Item / merchant: ${itemDescription}`,
    `Jumlah: ${order.orderType === "product" ? order.quantity : `${order.durationMonths ?? "—"} bulan`}`,
    `Total transaksi tercatat: ${money(order.totalAmount)}`,
    `Status transaksi: ${statusLabels[order.status]}`,
    "",
    "Catatan: Dokumen ini hanya menunjukkan transaksi yang tercatat di FlexiPay dan tidak mengonfirmasi pembayaran, pengiriman, atau penerimaan dana oleh merchant.",
  ];
  const filename = `flexipay-catatan-${order.referenceNumber.replace(/[^A-Za-z0-9_-]/g, "")}.txt`;

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
