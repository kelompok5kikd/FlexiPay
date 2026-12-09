"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type PinResetOtp = { email: string; code: string };

export function ForgotPinForm() {
  const router = useRouter();
  const [otp, setOtp] = useState<PinResetOtp | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function requestCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "");
    try {
      const response = await fetch("/api/auth/pin-reset/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const result = await response.json();
      if (!response.ok) { setError(result.error ?? "OTP belum dapat dibuat."); return; }
      setOtp({ email, code: result.notification.code });
      setMessage(result.message);
    } catch {
      setError("Tidak dapat terhubung. Coba lagi.");
    } finally { setLoading(false); }
  }

  async function resetPin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!otp) return;
    setError("");
    setMessage("");
    setLoading(true);
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/auth/pin-reset/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: otp.email,
          code: form.get("code"),
          newPin: form.get("newPin"),
        }),
      });
      const result = await response.json();
      if (!response.ok) { setError(result.error ?? "PIN belum dapat diperbarui."); return; }
      router.replace("/login?reset=1");
    } catch {
      setError("Tidak dapat terhubung. Coba lagi.");
    } finally { setLoading(false); }
  }

  return otp ? <form className="auth-form register-form" onSubmit={resetPin}>
    <div className="auth-otp-notification" role="status">
      <span>OTP DEMO FLEXIPAY</span>
      <strong>Kode OTP untuk demo</strong>
      <b>{otp.code}</b>
      <small>OTP berlaku selama 10 menit. Hanya tersedia di development dan preview.</small>
    </div>
    <label>Kode OTP<input name="code" type="text" inputMode="numeric" pattern="[0-9]{6}" autoComplete="one-time-code" required minLength={6} maxLength={6} /></label>
    <label>PIN baru (6 digit)<input name="newPin" type="password" inputMode="numeric" pattern="[0-9]{6}" autoComplete="new-password" required minLength={6} maxLength={6} /></label>
    {message && <p className="auth-success" role="status">{message}</p>}
    {error && <p className="auth-error" role="alert">{error}</p>}
    <button className="auth-submit" type="submit" disabled={loading}>{loading ? "Memperbarui PIN…" : "Simpan PIN baru"}<span>→</span></button>
  </form> : <form className="auth-form register-form" onSubmit={requestCode}>
    <label>Email akun<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
    {error && <p className="auth-error" role="alert">{error}</p>}
    <button className="auth-submit" type="submit" disabled={loading}>{loading ? "Membuat OTP…" : "Tampilkan OTP demo"}<span>→</span></button>
  </form>;
}
