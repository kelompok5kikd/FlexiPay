"use client";

import { FormEvent, useState } from "react";

type ForgotPinFormProps = {
  onBack: () => void;
  onSuccess: () => void;
};

export function ForgotPinForm({ onBack, onSuccess }: ForgotPinFormProps) {
  const [email, setEmail] = useState("");
  const [demoOtp, setDemoOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function requestOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/auth/pin-reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "request", email }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error ?? "OTP belum berhasil dibuat.");
        return;
      }
      setDemoOtp(result.demoOtp);
    } catch {
      setError("Tidak dapat terhubung. Periksa koneksi lalu coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  async function resetPin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/auth/pin-reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "confirm",
          email,
          otp: form.get("otp"),
          newPin: form.get("newPin"),
          confirmPin: form.get("confirmPin"),
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error ?? "PIN belum berhasil direset.");
        return;
      }
      onSuccess();
    } catch {
      setError("Tidak dapat terhubung. Periksa koneksi lalu coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return <section aria-labelledby="forgot-pin-title">
    <h2 id="forgot-pin-title" className="auth-subtitle">Lupa PIN FlexiPay?</h2>
    <p className="auth-intro">Masukkan email untuk membuat OTP demo. OTP hanya ditampilkan di mode development.</p>
    <form className="auth-form register-form" onSubmit={requestOtp}>
      <label>Email<input name="email" type="email" placeholder="nama@email.com" autoComplete="email" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} /></label>
      <button className="auth-submit" type="submit" disabled={loading}>{loading ? "Membuat OTP…" : "Tampilkan OTP"}<span>→</span></button>
    </form>
    {demoOtp && <>
      <p className="pin-reset-demo-code" role="status">OTP demo: <strong>{demoOtp}</strong></p>
      <form className="auth-form register-form" onSubmit={resetPin}>
        <label>Kode OTP<input name="otp" type="text" inputMode="numeric" pattern="[0-9]{6}" autoComplete="one-time-code" placeholder="Masukkan 6 digit OTP" required minLength={6} maxLength={6} /></label>
        <label>PIN baru (6 digit)<input name="newPin" type="password" inputMode="numeric" pattern="[0-9]{6}" autoComplete="new-password" placeholder="Masukkan PIN baru" required minLength={6} maxLength={6} /></label>
        <label>Konfirmasi PIN baru<input name="confirmPin" type="password" inputMode="numeric" pattern="[0-9]{6}" autoComplete="new-password" placeholder="Ulangi PIN baru" required minLength={6} maxLength={6} /></label>
        <button className="auth-submit" type="submit" disabled={loading}>{loading ? "Mereset PIN…" : "Reset PIN"}<span>→</span></button>
      </form>
    </>}
    {error && <p className="auth-error" role="alert">{error}</p>}
    <button className="auth-link" type="button" onClick={onBack}>Kembali ke login</button>
  </section>;
}
