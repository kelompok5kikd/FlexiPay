"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type Recovery = { email: string; code: string };

export function ForgotPinForm() {
  const router = useRouter();
  const [recovery, setRecovery] = useState<Recovery | null>(null);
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
      if (!response.ok) { setError(result.error ?? "Kode pemulihan belum dapat dibuat."); return; }
      setRecovery({ email, code: result.notification.code });
      setMessage(result.message);
    } catch {
      setError("Tidak dapat terhubung. Coba lagi.");
    } finally { setLoading(false); }
  }

  async function resetPin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!recovery) return;
    setError("");
    setMessage("");
    setLoading(true);
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/auth/pin-reset/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: recovery.email,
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

  return recovery ? <form className="auth-form register-form" onSubmit={resetPin}>
    <div className="auth-otp-notification" role="status">
      <span>NOTIFIKASI FLEXIPAY</span>
      <strong>Kode pemulihan FlexiPay</strong>
      <b>{recovery.code}</b>
      <small>Kode berlaku selama 10 menit.</small>
    </div>
    <label>Kode pemulihan<input name="code" type="text" inputMode="numeric" pattern="[0-9]{6}" autoComplete="one-time-code" required minLength={6} maxLength={6} /></label>
    <label>PIN baru (6 digit)<input name="newPin" type="password" inputMode="numeric" pattern="[0-9]{6}" autoComplete="new-password" required minLength={6} maxLength={6} /></label>
    {message && <p className="auth-success" role="status">{message}</p>}
    {error && <p className="auth-error" role="alert">{error}</p>}
    <button className="auth-submit" type="submit" disabled={loading}>{loading ? "Memperbarui PIN…" : "Simpan PIN baru"}<span>→</span></button>
  </form> : <form className="auth-form register-form" onSubmit={requestCode}>
    <label>Email akun<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
    {error && <p className="auth-error" role="alert">{error}</p>}
    <button className="auth-submit" type="submit" disabled={loading}>{loading ? "Memproses…" : "Tampilkan kode pemulihan"}<span>→</span></button>
  </form>;
}
