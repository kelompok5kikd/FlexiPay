import Link from "next/link";
import { connection } from "next/server";
import { ForgotPinForm } from "./forgot-pin-form";

export const metadata = { title: "Lupa PIN — FlexiPay" };
export const instant = false;

export default async function ForgotPasswordPage() {
  await connection();
  return <main className="auth-page"><div className="auth-backdrop" /><section className="auth-card register-card">
    <Link className="auth-logo" href="/login" aria-label="Kembali ke login"><img src="/flexipay-logo.png" alt="FlexiPay" /></Link>
    <div className="auth-eyebrow"><span /> PEMULIHAN AKUN</div>
    <h1>Lupa PIN FlexiPay?</h1>
    <p className="auth-intro">Masukkan email, lalu gunakan OTP demo yang ditampilkan untuk membuat PIN baru.</p>
    <ForgotPinForm />
    <div className="auth-switch"><Link href="/login">Kembali ke login</Link></div>
    <div className="auth-footnote">PIN lama dan sesi akun akan dinonaktifkan setelah PIN baru disimpan.</div>
  </section></main>;
}
