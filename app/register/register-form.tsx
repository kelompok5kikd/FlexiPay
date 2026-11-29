"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type FormError = { field?: string; message: string } | null;
type VerificationNotice = { title: string; code: string; expiresAt: string };
type PendingRegistration = { userId: string; email: string; phone: string; notification: VerificationNotice };

export function RegisterForm({ onSuccess, afterRegistrationPath = "/login?registered=1" }: { onSuccess?: () => void; afterRegistrationPath?: string }) {
  const router = useRouter();
  const [error, setError] = useState<FormError>(null);
  const [loading, setLoading] = useState(false);
  const [pending, setPending] = useState<PendingRegistration | null>(null);
  const [code, setCode] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    const form = new FormData(event.currentTarget);
    try {
      if (pending) {
        const response = await fetch("/api/auth/register/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId: pending.userId, code }),
        });
        const result = await response.json();
        if (!response.ok) { setError({ message: result.error ?? "Kode verifikasi belum dapat diterima." }); return; }
        if (onSuccess) onSuccess();
        else router.push(afterRegistrationPath);
        return;
      }

      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.get("fullName"), phone: form.get("phone"), email: form.get("email"),
          pin: form.get("pin"), acceptTerms: form.get("acceptTerms") === "on",
        }),
      });
      const result = await response.json();
      if (!response.ok) { setError({ field: result.field, message: result.error ?? "Registrasi belum berhasil." }); return; }
      setPending({
        userId: result.userId,
        email: String(form.get("email")),
        phone: String(form.get("phone")).replace(/[\s()-]/g, ""),
        notification: result.notification,
      });
    } catch {
      setError({ message: "Tidak dapat terhubung. Periksa koneksi lalu coba lagi." });
    } finally { setLoading(false); }
  }

  async function resendCode() {
    if (!pending) return;
    setError(null);
    setLoading(true);
    try {
      const response = await fetch("/api/auth/register/resend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: pending.email, phone: pending.phone }),
      });
      const result = await response.json();
      if (!response.ok) { setError({ message: result.error ?? "Kode belum dapat dikirim ulang." }); return; }
      setPending({ ...pending, notification: result.notification });
      setCode("");
    } catch {
      setError({ message: "Tidak dapat terhubung. Coba lagi." });
    } finally { setLoading(false); }
  }

  const errorFor = (field: string) => error?.field === field ? <small className="field-error" role="alert">{error.message}</small> : null;
  return <form className="auth-form register-form" onSubmit={submit}>
    {pending ? <>
      <div className="auth-otp-notification" role="status">
        <span>NOTIFIKASI FLEXIPAY</span>
        <strong>{pending.notification.title}</strong>
        <b>{pending.notification.code}</b>
        <small>Kode berlaku selama 10 menit.</small>
      </div>
      <label>Kode OTP 6 angka<input name="otpCode" type="text" inputMode="numeric" pattern="[0-9]{6}" autoComplete="one-time-code" placeholder="Masukkan kode dari notifikasi" value={code} onChange={(event) => setCode(event.target.value)} required minLength={6} maxLength={6} /></label>
      {error && <p className="auth-error" role="alert">{error.message}</p>}
      <button className="auth-submit" type="submit" disabled={loading}>{loading ? "Memverifikasi…" : "Verifikasi dan buat akun"}<span>→</span></button>
      <button className="auth-resend-code" type="button" onClick={resendCode} disabled={loading}>Kirim ulang kode</button>
    </> : <>
      <label>Nama lengkap<input name="fullName" type="text" placeholder="Nama kamu" autoComplete="name" required minLength={2} maxLength={100} /></label>
      <label>Nomor HP<input name="phone" type="tel" placeholder="08xxxxxxxxxx" autoComplete="tel" required maxLength={18} />{errorFor("phone")}</label>
      <label>Email<input name="email" type="email" placeholder="nama@email.com" autoComplete="email" required maxLength={254} />{errorFor("email")}</label>
      <label>PIN FlexiPay (6 digit)<input name="pin" type="password" inputMode="numeric" pattern="[0-9]{6}" placeholder="Masukkan 6 digit PIN" autoComplete="new-password" required minLength={6} maxLength={6} />{errorFor("pin")}</label>
      <label className="terms-label"><input name="acceptTerms" type="checkbox" required /> <span>Saya menyetujui syarat dan ketentuan FlexiPay.</span></label>
      {errorFor("acceptTerms")}
      {error && !error.field && <p className="auth-error" role="alert">{error.message}</p>}
      <button className="auth-submit" type="submit" disabled={loading}>{loading ? "Memproses pendaftaran…" : "Lanjut ke verifikasi"}<span>→</span></button>
    </>}
  </form>;
}
