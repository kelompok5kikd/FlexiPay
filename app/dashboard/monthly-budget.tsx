"use client";

import { useEffect, useState, type FormEvent } from "react";
import styles from "./monthly-budget.module.css";

type MonthlyBudgetSummary = {
  month: string;
  budget: { amount: number } | null;
  spending: {
    totalAmount: number;
    transactionCount: number;
    averagePerDay: number;
    categories: { name: string; amount: number; count: number }[];
  };
  isCurrentMonth: boolean;
  daysInMonth: number;
  elapsedDays: number;
};

type Result =
  | { month: string; status: "loading" }
  | { month: string; status: "success"; summary: MonthlyBudgetSummary }
  | { month: string; status: "error"; error: string };

function getJakartaMonth() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
  }).formatToParts(new Date());
  const value = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${value("year")}-${value("month")}`;
}

const money = (value: number) => new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
}).format(value);

function monthLabel(month: string) {
  return new Intl.DateTimeFormat("id-ID", {
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(new Date(`${month}-01T00:00:00.000Z`));
}

export function MonthlyBudget() {
  const [month, setMonth] = useState(getJakartaMonth);
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState<Result>({ month, status: "loading" });
  const [retry, setRetry] = useState(0);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/budget/monthly?month=${encodeURIComponent(month)}`, {
      signal: controller.signal,
      cache: "no-store",
    })
      .then(async (response) => {
        const data: { summary?: MonthlyBudgetSummary; error?: string } = await response.json();
        if (!response.ok) throw new Error(data.error ?? "Anggaran bulanan belum dapat dimuat.");
        if (!data.summary) throw new Error("Data anggaran bulanan tidak tersedia.");
        if (!controller.signal.aborted) {
          setAmount(data.summary.budget ? String(data.summary.budget.amount) : "");
          setResult({ month, status: "success", summary: data.summary });
        }
      })
      .catch((cause: unknown) => {
        if (cause instanceof DOMException && cause.name === "AbortError") return;
        if (!controller.signal.aborted) {
          setResult({
            month,
            status: "error",
            error: cause instanceof Error ? cause.message : "Anggaran bulanan belum dapat dimuat.",
          });
        }
      });

    return () => controller.abort();
  }, [month, retry]);

  const visibleResult = result.month === month ? result : { month, status: "loading" as const };
  const isLoading = visibleResult.status === "loading";
  const summary = visibleResult.status === "success" ? visibleResult.summary : null;
  const usagePercent = summary?.budget
    ? Math.round((summary.spending.totalAmount / summary.budget.amount) * 100)
    : 0;
  const remaining = summary?.budget
    ? summary.budget.amount - summary.spending.totalAmount
    : 0;
  const topCategory = summary?.spending.categories[0];
  const daysRemaining = summary ? Math.max(0, summary.daysInMonth - summary.elapsedDays) : 0;
  const projectedSpend = summary?.isCurrentMonth
    ? Math.round(summary.spending.averagePerDay * summary.daysInMonth)
    : 0;
  const dailyGuideline = daysRemaining > 0 && remaining > 0
    ? Math.floor(remaining / daysRemaining)
    : 0;

  async function saveBudget(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);
    const numericAmount = Number(amount);
    if (!Number.isSafeInteger(numericAmount) || numericAmount <= 0) {
      setFeedback({ type: "error", message: "Masukkan nominal anggaran lebih dari Rp0." });
      return;
    }

    setSaving(true);
    try {
      const response = await fetch("/api/budget/monthly", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ month, amount: numericAmount }),
      });
      const data: { summary?: MonthlyBudgetSummary; error?: string } = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Anggaran belum dapat disimpan.");
      if (!data.summary) throw new Error("Konfirmasi anggaran tidak tersedia.");
      setAmount(String(data.summary.budget?.amount ?? ""));
      setResult({ month, status: "success", summary: data.summary });
      setFeedback({ type: "success", message: "Anggaran bulanan berhasil disimpan." });
    } catch (cause) {
      setFeedback({
        type: "error",
        message: cause instanceof Error ? cause.message : "Anggaran belum dapat disimpan. Coba lagi.",
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className={styles.section} aria-labelledby="monthly-budget-title" aria-busy={isLoading || saving}>
      <header className={styles.header}>
        <div>
          <span className={styles.eyebrow}>ANGGARAN · SMART BUDGETING</span>
          <h2 id="monthly-budget-title">Anggaran bulanan</h2>
          <p>Atur batas pengeluaran dan pantau transaksi FlexiPay yang tercatat.</p>
        </div>
        <label className={styles.monthPicker}>
          <span>Pilih bulan</span>
          <input
            type="month"
            value={month}
            onChange={(event) => {
              setMonth(event.target.value);
              setFeedback(null);
            }}
            aria-label="Pilih bulan anggaran"
          />
        </label>
      </header>

      {isLoading ? (
        <div className={styles.message} role="status">Memuat anggaran dan transaksi {monthLabel(month)}…</div>
      ) : visibleResult.status === "error" ? (
        <div className={styles.error} role="alert">
          <p>{visibleResult.error}</p>
          <button
            type="button"
            onClick={() => {
              setResult({ month, status: "loading" });
              setRetry((current) => current + 1);
            }}
          >
            Coba lagi
          </button>
        </div>
      ) : summary ? (
        <>
          <div className={styles.metrics}>
            <article className={styles.metric}>
              <span>Batas anggaran</span>
              <strong>{summary.budget ? money(summary.budget.amount) : "Belum diatur"}</strong>
              <small>{monthLabel(summary.month)}</small>
            </article>
            <article className={styles.metric}>
              <span>Pengeluaran tercatat</span>
              <strong>{money(summary.spending.totalAmount)}</strong>
              <small>{summary.spending.transactionCount} transaksi FlexiPay</small>
            </article>
            <article className={styles.metric}>
              <span>{remaining < 0 ? "Melebihi anggaran" : "Sisa anggaran"}</span>
              <strong className={remaining < 0 ? styles.overBudget : ""}>
                {summary.budget ? money(Math.abs(remaining)) : "—"}
              </strong>
              <small>{summary.budget ? `${Math.max(0, usagePercent)}% dari batas terpakai` : "Atur batas untuk melihat sisa"}</small>
            </article>
          </div>

          {summary.budget ? (
            <div className={styles.progressCard}>
              <div className={styles.progressHeading}>
                <strong>
                  {usagePercent >= 100 ? "Anggaran terlampaui" : usagePercent >= 80 ? "Anggaran hampir tercapai" : "Penggunaan anggaran"}
                </strong>
                <span>{usagePercent}%</span>
              </div>
              <progress
                className={usagePercent >= 100 ? styles.progressOver : usagePercent >= 80 ? styles.progressNear : ""}
                value={Math.min(usagePercent, 100)}
                max={100}
                aria-label={`${usagePercent}% anggaran terpakai`}
              />
              <small>
                {usagePercent >= 100
                  ? `Pengeluaran sudah melebihi batas sebesar ${money(Math.abs(remaining))}.`
                  : usagePercent >= 80
                    ? "Pengeluaran mendekati batas bulanan yang kamu tentukan."
                    : `Tersisa ${money(remaining)} untuk bulan ini.`}
              </small>
            </div>
          ) : (
            <div className={styles.empty}>
              <strong>Belum ada anggaran untuk {monthLabel(month)}</strong>
              <p>Tentukan batas pengeluaran di bawah agar penggunaan anggaran bisa dipantau.</p>
            </div>
          )}

          <article className={styles.insight} aria-labelledby="budget-insight-title">
            <div className={styles.insightIcon} aria-hidden="true">✦</div>
            <div>
              <span className={styles.insightLabel}>SMART BUDGETING · BERDASARKAN DATA</span>
              <h3 id="budget-insight-title">Insight pengeluaran</h3>
              {summary.spending.transactionCount === 0 ? (
                <p>Belum ada transaksi FlexiPay yang tercatat pada bulan ini. Insight akan muncul setelah transaksi tersedia.</p>
              ) : summary.isCurrentMonth && summary.budget ? (
                projectedSpend > summary.budget.amount ? (
                  <p>
                    Jika pola saat ini berlanjut, pengeluaran bulan ini diperkirakan {money(projectedSpend)}, melewati anggaran.
                    {daysRemaining > 0 && remaining > 0 ? ` Sisa anggaran sekitar ${money(dailyGuideline)} per hari hingga akhir bulan.` : ""}
                  </p>
                ) : (
                  <p>
                    Dengan rata-rata {money(summary.spending.averagePerDay)} per hari, pengeluaran diperkirakan {money(projectedSpend)} sampai akhir bulan.
                    {daysRemaining > 0 && remaining > 0 ? ` Batas rata-rata agar tetap dalam anggaran sekitar ${money(dailyGuideline)} per hari.` : ""}
                  </p>
                )
              ) : topCategory ? (
                <p>
                  Kategori pengeluaran terbesar adalah {topCategory.name}, sebesar {money(topCategory.amount)} dari {topCategory.count} transaksi.
                  {!summary.budget ? " Atur anggaran untuk membandingkan pengeluaran dengan batas bulanan." : ""}
                </p>
              ) : (
                <p>Belum cukup data untuk membuat insight pengeluaran.</p>
              )}
              <small>
                Hanya menggunakan transaksi akun ini yang tercatat berhasil/diproses. Proyeksi merupakan perkiraan dari pola bulan berjalan, bukan kepastian.
              </small>
            </div>
          </article>

          <form className={styles.form} onSubmit={saveBudget}>
            <label>
              <span>Nominal anggaran {monthLabel(month)} (Rp)</span>
              <input
                type="number"
                min="1"
                step="1"
                inputMode="numeric"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                placeholder="Contoh: 3000000"
                required
              />
            </label>
            <button type="submit" disabled={saving || isLoading}>
              {saving ? "Menyimpan…" : summary.budget ? "Perbarui anggaran" : "Simpan anggaran"}
            </button>
          </form>

          {feedback && (
            <p className={feedback.type === "success" ? styles.successMessage : styles.errorMessage} role={feedback.type === "success" ? "status" : "alert"}>
              {feedback.message}
            </p>
          )}
        </>
      ) : null}
    </section>
  );
}
