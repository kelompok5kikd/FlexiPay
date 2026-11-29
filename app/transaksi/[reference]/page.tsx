import Link from "next/link";
import { connection } from "next/server";
import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/current-user";
import { getAvailableCredit, getUserCommerceOrder } from "@/lib/commerce-db";
import { SiteHeader } from "../../site-header";

export const metadata = { title: "Detail transaksi — FlexiPay" };
export const instant = false;

const money = (value: number) => new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
}).format(value);

const dateTime = (value: string) => new Intl.DateTimeFormat("id-ID", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "Asia/Jakarta",
}).format(new Date(value));

const statusLabels: Record<string, string> = {
  confirmed: "Terkonfirmasi",
  processing: "Diproses",
  completed: "Selesai",
  cancelled: "Dibatalkan",
};

const receiptStatuses = new Set(["confirmed", "processing", "completed"]);

export default async function TransactionPage({ params }: { params: Promise<{ reference: string }> }) {
  await connection();
  const { reference } = await params;
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(`/transaksi/${reference}`)}`);

  const [order, availableLimit] = await Promise.all([
    getUserCommerceOrder(user.id, reference),
    getAvailableCredit(user.id),
  ]);
  if (!order) notFound();

  const owner = order.owner as Record<string, string> | null;
  const recipient = order.recipient as Record<string, string>;
  const canDownloadReceipt = receiptStatuses.has(order.status);
  const statusLabel = statusLabels[order.status] ?? order.status;
  const whatsapp = owner?.whatsappNumber && canDownloadReceipt
    ? `https://wa.me/${owner.whatsappNumber}?text=${encodeURIComponent(`Halo, saya ingin menanyakan transaksi FlexiPay dengan referensi ${order.referenceNumber}.`)}`
    : null;

  return (
    <main className="commerce-page">
      <SiteHeader user={user} totalLimit={availableLimit} />
      <div className="commerce-result">
        <span className="commerce-result-check" aria-hidden="true">{order.status === "cancelled" ? "!" : "✓"}</span>
        <div className="credit-eyebrow"><i /> FLEXIPAY · CATATAN TRANSAKSI</div>
        <h1>{order.status === "cancelled" ? "Transaksi dibatalkan." : "Detail transaksi."}</h1>
        <p>Informasi transaksi FlexiPay yang tercatat untuk akunmu.</p>

        <div className="commerce-result-summary">
          <div><span>Referensi</span><b>{order.referenceNumber}</b></div>
          <div><span>Tanggal transaksi</span><b>{dateTime(order.createdAt)} WIB</b></div>
          <div><span>{order.orderType === "rental" ? "Properti" : "Produk"}</span><b>{order.itemName}</b></div>
          {order.orderType === "product"
            ? <div><span>Jumlah item</span><b>{order.quantity}</b></div>
            : order.durationMonths
              ? <div><span>Durasi sewa</span><b>{order.durationMonths} bulan</b></div>
              : null}
          {owner && <>
            <div><span>Pemilik / merchant</span><b>{owner.name}</b></div>
            <div><span>Alamat properti</span><b>{owner.address}</b></div>
          </>}
          {order.orderType === "product" && <>
            <div><span>Nama penerima</span><b>{recipient.name}</b></div>
            <div><span>Alamat pengiriman</span><b>{recipient.address}, {recipient.postalCode}</b></div>
          </>}
          <div><span>Total transaksi tercatat</span><b>{money(order.totalAmount)}</b></div>
          <div><span>Status</span><b>{statusLabel}</b></div>
        </div>

        {canDownloadReceipt && (
          <a
            className="commerce-submit"
            href={`/api/commerce/orders/${encodeURIComponent(order.referenceNumber)}/receipt`}
          >
            Unduh catatan transaksi <span>↓</span>
          </a>
        )}
        {whatsapp && (
          <a className="commerce-submit whatsapp-link" href={whatsapp} target="_blank" rel="noreferrer">
            Hubungi pemilik via WhatsApp <span>↗</span>
          </a>
        )}
        <p className="transaction-record-note">
          Catatan FlexiPay ini menunjukkan transaksi yang tersimpan di FlexiPay dan bukan bukti pembayaran eksternal kepada merchant.
        </p>
        <Link className="commerce-secondary-link" href="/dashboard">Kembali ke dashboard <span>→</span></Link>
      </div>
    </main>
  );
}
