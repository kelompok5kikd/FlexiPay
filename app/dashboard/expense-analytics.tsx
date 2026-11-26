"use client";

import { useEffect, useState } from "react";
import type { ExpenseAnalyticsData, ExpenseAnalyticsPeriod } from "@/lib/commerce-db";
import styles from "./expense-analytics.module.css";

const periods: { value: ExpenseAnalyticsPeriod; label: string }[] = [
  { value: "day", label: "Hari ini" },
  { value: "week", label: "Minggu ini" },
  { value: "month", label: "Bulan ini" },
];

const categoryColors = ["#1764f5", "#20b773", "#ffb446", "#9a7bea", "#bdc8dc", "#18a6b4"];
const categoryLabels: Record<string, string> = {
  Accessories: "Aksesori",
  Bags: "Tas",
  Electronics: "Elektronik",
  Entertainment: "Hiburan",
  "Food & Drink": "Makanan & Minuman",
  Food: "Makanan & Minuman",
  Footwear: "Alas kaki",
  Groceries: "Kebutuhan sehari-hari",
  Home: "Rumah",
  Hunian: "Sewa hunian",
  Lifestyle: "Gaya hidup",
  "Lainnya": "Lainnya",
  "Pet Supplies": "Kebutuhan hewan",
  Shopping: "Belanja",
  Transport: "Transportasi",
  Transportation: "Transportasi",
};

const money = (value: number) => new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
}).format(value);

function categoryLabel(value: string) {
  return categoryLabels[value] ?? value;
}

function visibleCategories(categories: ExpenseAnalyticsData["categories"]) {
  const named = categories.filter((category) => category.name !== "Lainnya");
  const top = named.slice(0, 5);
  const visibleNames = new Set(top.map((category) => category.name));
  const remaining = categories.filter((category) => !visibleNames.has(category.name));
  if (remaining.length) {
    top.push({
      name: "Lainnya",
      amount: remaining.reduce((total, category) => total + category.amount, 0),
      count: remaining.reduce((total, category) => total + category.count, 0),
    });
  }
  return top;
}

export function ExpenseAnalytics({ approvedLimit, usedLimit }: { approvedLimit: number; usedLimit: number }) {
  const [period, setPeriod] = useState<ExpenseAnalyticsPeriod>("week");
  const [result, setResult] = useState<
    | { period: ExpenseAnalyticsPeriod; status: "loading" }
    | { period: ExpenseAnalyticsPeriod; status: "success"; analytics: ExpenseAnalyticsData }
    | { period: ExpenseAnalyticsPeriod; status: "error"; error: string }
  >({ period: "week", status: "loading" });
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/analytics/expenses?period=${period}`, { signal: controller.signal, cache: "no-store" })
      .then(async (response) => {
        const result: { analytics?: ExpenseAnalyticsData; error?: string } = await response.json();
        if (!response.ok) throw new Error(result.error ?? "Analisis pengeluaran belum dapat dimuat.");
        if (!result.analytics) throw new Error("Data analisis pengeluaran tidak tersedia.");
        if (!controller.signal.aborted) setResult({ period, status: "success", analytics: result.analytics });
      })
      .catch((cause: unknown) => {
        if (cause instanceof DOMException && cause.name === "AbortError") return;
        if (!controller.signal.aborted) {
          setResult({
            period,
            status: "error",
            error: cause instanceof Error ? cause.message : "Analisis pengeluaran belum dapat dimuat.",
          });
        }
      });

    return () => controller.abort();
  }, [period, retry]);

  const visibleResult = result.period === period ? result : { period, status: "loading" as const };
  const isLoading = visibleResult.status === "loading";
  const analytics = visibleResult.status === "success" ? visibleResult.analytics : null;
  const error = visibleResult.status === "error" ? visibleResult.error : null;
  const usagePercent = approvedLimit > 0
    ? Math.min(100, Math.round((usedLimit / approvedLimit) * 100))
    : 0;
  const chartCategories = analytics ? visibleCategories(analytics.categories) : [];
  const donutStops = chartCategories.map((category, index) => {
    const start = chartCategories.slice(0, index).reduce(
      (total, previous) => total + (analytics && analytics.totalAmount > 0 ? (previous.amount / analytics.totalAmount) * 100 : 0),
      0,
    );
    const end = start + (analytics && analytics.totalAmount > 0 ? (category.amount / analytics.totalAmount) * 100 : 0);
    return `${categoryColors[index % categoryColors.length]} ${start}% ${end}%`;
  });
  const donutBackground = donutStops.length ? `conic-gradient(${donutStops.join(", ")})` : "#e8edf5";
  const chartMaximum = analytics
    ? Math.max(1, ...analytics.chartPoints.flatMap((point) => [point.currentAmount, point.previousAmount]))
    : 1;
  const topCategory = analytics?.categories[0];
  const topCategoryShare = analytics && topCategory && analytics.totalAmount > 0
    ? Math.round((topCategory.amount / analytics.totalAmount) * 100)
    : 0;

  return (
    <section className={styles.section} aria-labelledby="expense-analytics-title" aria-busy={isLoading}>
      <header className={styles.header}>
        <div>
          <span className={styles.eyebrow}>PENGELUARAN · TRANSAKSI TERCATAT</span>
          <h2 id="expense-analytics-title">Analisis pengeluaran</h2>
          <p>Ikuti penggunaan limit dan distribusi transaksi FlexiPay kamu.</p>
        </div>
        <div className={styles.periodTabs} role="tablist" aria-label="Periode analisis pengeluaran">
          {periods.map((option) => (
            <button
              type="button"
              role="tab"
              aria-selected={period === option.value}
              className={period === option.value ? styles.activePeriod : ""}
              key={option.value}
              onClick={() => setPeriod(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </header>

      <div className={styles.limitUsage}>
        <div className={styles.limitUsageCopy}>
          <div>
            <span>Limit terpakai saat ini</span>
            <strong>{money(usedLimit)}</strong>
          </div>
          <small>{approvedLimit > 0 ? `dari ${money(approvedLimit)} limit disetujui` : "Belum ada limit yang disetujui"}</small>
        </div>
        <progress value={usagePercent} max={100} aria-label={`${usagePercent}% limit terpakai`} />
        <b>{usagePercent}%</b>
      </div>

      {isLoading ? (
        <div className={styles.loading} role="status">Memuat analisis dari transaksi akunmu…</div>
      ) : error ? (
        <div className={styles.error} role="alert">
          <p>{error}</p>
          <button
            type="button"
            onClick={() => {
              setResult({ period, status: "loading" });
              setRetry((current) => current + 1);
            }}
          >
            Coba lagi
          </button>
        </div>
      ) : analytics ? (
        <>
          <div className={styles.metrics}>
            <article className={styles.metric}>
              <span>Total pengeluaran</span>
              <strong>{money(analytics.totalAmount)}</strong>
              <small>Untuk periode {periods.find((option) => option.value === period)?.label.toLowerCase()}</small>
            </article>
            <article className={styles.metric}>
              <span>Jumlah transaksi</span>
              <strong>{analytics.transactionCount} transaksi</strong>
              <small>Transaksi berhasil FlexiPay</small>
            </article>
            <article className={styles.metric}>
              <span>Rata-rata per hari</span>
              <strong>{money(analytics.averagePerDay)}</strong>
              <small>Selama periode yang dipilih</small>
            </article>
            <article className={styles.metric}>
              <span>Kategori terbesar</span>
              <strong>{topCategory ? categoryLabel(topCategory.name) : "Belum tersedia"}</strong>
              <small>{topCategory ? `${topCategoryShare}% dari total pengeluaran` : "Kategori muncul setelah transaksi tercatat"}</small>
            </article>
          </div>

          {analytics.transactionCount === 0 ? (
            <div className={styles.empty} role="status">
              <span aria-hidden="true">⌁</span>
              <h3>Belum ada pengeluaran pada periode ini</h3>
              <p>Grafik dan kategori akan terisi setelah transaksi FlexiPay berhasil tercatat.</p>
            </div>
          ) : (
            <>
              <div className={styles.visualGrid}>
                <article className={styles.card}>
                  <div className={styles.cardHeading}>
                    <div><h3>Grafik pengeluaran</h3><p>Bandingkan dengan periode sebelumnya</p></div>
                    <span className={styles.currentIndicator}>● Aktual</span>
                  </div>
                  <strong className={styles.chartTotal}>{money(analytics.totalAmount)}</strong>
                  <div className={styles.chartLayout}>
                    <div className={styles.yAxis} aria-hidden="true">
                      <span>100%</span><span>75%</span><span>50%</span><span>25%</span><span>0%</span>
                    </div>
                    <div className={styles.plot} role="img" aria-label={`Grafik pengeluaran ${periods.find((option) => option.value === period)?.label.toLowerCase()}`}>
                      <div className={styles.barGroups} style={{ gridTemplateColumns: `repeat(${analytics.chartPoints.length}, minmax(0, 1fr))` }}>
                        {analytics.chartPoints.map((point) => (
                          <div className={styles.barGroup} key={point.label} aria-label={`${point.label}: ${money(point.currentAmount)}; periode sebelumnya ${money(point.previousAmount)}`}>
                            <div className={styles.barPair}>
                              <span
                                className={styles.currentBar}
                                style={{ height: `${point.currentAmount > 0 ? Math.max(3, (point.currentAmount / chartMaximum) * 100) : 0}%` }}
                                title={`${point.label}: ${money(point.currentAmount)}`}
                              />
                              <span
                                className={styles.previousBar}
                                style={{ height: `${point.previousAmount > 0 ? Math.max(3, (point.previousAmount / chartMaximum) * 100) : 0}%` }}
                                title={`${point.label} periode sebelumnya: ${money(point.previousAmount)}`}
                              />
                            </div>
                            <span className={styles.axisLabel}>{point.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className={styles.legend}>
                    <span><i className={styles.legendCurrent} /> Periode ini</span>
                    <span><i className={styles.legendPrevious} /> Periode sebelumnya</span>
                  </div>
                </article>

                <article className={styles.card}>
                  <div className={styles.cardHeading}>
                    <div><h3>Uangmu paling banyak ke mana?</h3><p>Komposisi pengeluaran per kategori</p></div>
                  </div>
                  <div className={styles.donutSection}>
                    <div className={styles.donut} style={{ background: donutBackground }} role="img" aria-label="Komposisi kategori pengeluaran">
                      <div className={styles.donutCenter}><strong>{money(analytics.totalAmount)}</strong><small>Total keluar</small></div>
                    </div>
                    <ul className={styles.donutLegend}>
                      {chartCategories.map((category, index) => (
                        <li key={`${category.name}-${index}`}>
                          <i style={{ backgroundColor: categoryColors[index % categoryColors.length] }} />
                          <span>{categoryLabel(category.name)}</span>
                          <b>{Math.round((category.amount / analytics.totalAmount) * 100)}%</b>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <small className={styles.cardFootnote}>Kategori dihitung dari transaksi FlexiPay yang berhasil.</small>
                </article>
              </div>

              <div className={styles.detailGrid}>
                <article className={styles.card}>
                  <div className={styles.cardHeading}>
                    <div><h3>Rincian kategori</h3><p>Bandingkan nominal setiap jenis pengeluaran</p></div>
                  </div>
                  <ul className={styles.categoryList}>
                    {analytics.categories.map((category, index) => {
                      const share = Math.round((category.amount / analytics.totalAmount) * 100);
                      return (
                        <li key={category.name}>
                          <div className={styles.categoryTopline}>
                            <span className={styles.categoryIcon} aria-hidden="true">{categoryLabel(category.name).slice(0, 1)}</span>
                            <div className={styles.categoryName}><strong>{categoryLabel(category.name)}</strong><small>{category.count} transaksi · {share}% dari total</small></div>
                            <b>{money(category.amount)}</b>
                          </div>
                          <div className={styles.categoryTrack}><span style={{ width: `${share}%`, backgroundColor: categoryColors[index % categoryColors.length] }} /></div>
                        </li>
                      );
                    })}
                  </ul>
                </article>

                <article className={styles.card}>
                  <div className={styles.cardHeading}>
                    <div><h3>Transaksi terbaru</h3><p>Aktivitas pengeluaran pada periode ini</p></div>
                  </div>
                  <ul className={styles.recentList}>
                    {analytics.recentTransactions.map((transaction) => (
                      <li key={transaction.id}>
                        <span className={styles.categoryIcon} aria-hidden="true">{categoryLabel(transaction.category).slice(0, 1)}</span>
                        <div className={styles.recentName}>
                          <strong>{transaction.itemName}</strong>
                          <small>{categoryLabel(transaction.category)} · {new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", timeZone: "Asia/Jakarta" }).format(new Date(transaction.createdAt))}</small>
                        </div>
                        <b>{money(transaction.amount)}</b>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
              <p className={styles.dataNote}>Ringkasan ini hanya menampilkan transaksi milik akun yang sedang login.</p>
            </>
          )}
        </>
      ) : (
        <div className={styles.error} role="alert">Data analisis pengeluaran tidak tersedia.</div>
      )}
    </section>
  );
}
