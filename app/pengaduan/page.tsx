import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getCurrentUser } from "@/lib/current-user";
import { ComplaintCenter } from "./complaint-center";

export const metadata = { title: "Pengaduan — FlexiPay" };
export const instant = false;

export default async function ComplaintPage() {
  await connection();
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent("/pengaduan")}`);
  return <main className="complaint-page">
    <header className="complaint-page-header"><Link href="/dashboard">← Kembali ke dashboard</Link><span>FLEXIPAY · LAYANAN NASABAH</span><h1>Pusat pengaduan</h1><p>Kirim laporan dan pantau balasan admin di halaman ini.</p></header>
    <ComplaintCenter />
  </main>;
}
