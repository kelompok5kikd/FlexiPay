"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import type { UserCommerceOrder } from "@/lib/commerce-db";
import styles from "./transaction-history.module.css";

type Filters = { from: string; to: string; type: string; status: string };
type OrdersResponse = { orders?: UserCommerceOrder[]; error?: string };

const emptyFilters: Filters = { from: "", to: "", type: "", status: "" };
const statusLabels: Record<string, string> = {
  confirmed: "Terkonfirmasi",
  processing: "Diproses",
  completed: "Selesai",
  cancelled: "Dibatalkan",
};

const money = (value: number) => new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
}).format(value);

function dateTime(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Jakarta",
  }).format(new Date(value));
}

export function TransactionHistory() {
  const [values, setValues] = useState<Filters>(emptyFilters);
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [orders, setOrders] = useState<UserCommerceOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [validationError, setValidationError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams();
    if (filters.from) params.set("from", filters.from);
    if (filters.to) params.set("to", filters.to);
    if (filters.type) params.set("type", filters.type);
    if (filters.status) params.set("status", filters.status);
    const query = params.size ? `?${params}` : "";

    fetch(`/api/commerce/orders${query}`, { signal: controller.signal, cache: "no-store" })
      .then(async (response) => {
        const result: OrdersResponse = await response.json();
        if (!response.ok) throw new Error(result.error ?? "Riwayat transaksi belum dapat dimuat.");
        setOrders(result.orders ?? []);
      })
      .catch((cause: unknown) => {
        if (cause instanceof DOMException && cause.name === "AbortError") return;
        setError(cause instanceof Error ? cause.message : "Riwayat transaksi belum dapat dimuat.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [filters]);

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (values.from && values.to && values.from > values.to) {
      setValidationError("Tanggal mulai harus sama dengan atau sebelum tanggal akhir.");
      return;
    }
    setValidationError("");
    setLoading(true);
    setError("");
    setFilters({ ...values });
  }

  function clearFilters() {
    setValues(emptyFilters);
    setFilters(emptyFilters);
    setValidationError("");
    setLoading(true);
    setError("");
  }

  function retry() {
    setLoading(true);
    setError("");
    setFilters({ ...filters });
  }

  return (
    <section className={styles.section} aria-labelledby="transaction-history-title" aria-busy={loading}>
      <header className={styles.header}>
        <div>
          <span className={styles.eyebrow}>AKTIVITAS AKUN</span>
          <h2 id="transaction-history-title">Riwayat transaksi</h2>
          <p>Filter dan lihat transaksi FlexiPay yang tercatat pada akunmu.</p>
        </div>
        <span className={styles.count}>{loading ? "Memuat…" : `${orders.length} transaksi`}</span>
      </header>

      <form className={styles.filters} onSubmit={applyFilters}>
        <div className={styles.field}>
          <label htmlFor="transaction-from-date">Dari tanggal</label>
          <input
            id="transaction-from-date"
            type="date"
            value={values.from}
            max={values.to || undefined}
            onChange={(event) => setValues({ ...values, from: event.target.value })}
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="transaction-to-date">Sampai tanggal</label>
          <input
            id="transaction-to-date"
            type="date"
            value={values.to}
            min={values.from || undefined}
            onChange={(event) => setValues({ ...values, to: event.target.value })}
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="transaction-type">Jenis transaksi</label>
          <select id="transaction-type" value={values.type} onChange={(event) => setValues({ ...values, type: event.target.value })}>
            <option value="">Semua jenis</option>
            <option value="product">Produk</option>
            <option value="rental">Sewa</option>
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor="transaction-status">Status</label>
          <select id="transaction-status" value={values.status} onChange={(event) => setValues({ ...values, status: event.target.value })}>
            <option value="">Semua status</option>
            <option value="confirmed">Terkonfirmasi</option>
            <option value="processing">Diproses</option>
            <option value="completed">Selesai</option>
            <option value="cancelled">Dibatalkan</option>
          </select>
        </div>
        <div className={styles.actions}>
          <button type="submit" className={styles.apply}>Terapkan filter</button>
          <button type="button" className={styles.clear} onClick={clearFilters}>Hapus filter</button>
        </div>
      </form>

      {validationError && <p className={styles.validation} role="alert">{validationError}</p>}
      {loading ? (
        <p className={styles.message} role="status">Memuat transaksi…</p>
      ) : error ? (
        <div className={styles.error} role="alert">
          <p>{error}</p>
          <button type="button" onClick={retry}>Coba lagi</button>
        </div>
      ) : orders.length ? (
        <div className={styles.list}>
          {orders.map((order) => (
            <Link className={styles.row} href={`/transaksi/${encodeURIComponent(order.referenceNumber)}`} key={order.id}>
              <span className={`${styles.icon} ${order.orderType === "rental" ? styles.rental : ""}`} aria-hidden="true">
                {order.orderType === "rental" ? "⌂" : "▧"}
              </span>
              <span className={styles.main}>
                <strong>{order.itemName}</strong>
                <small>{order.referenceNumber} · {dateTime(order.createdAt)}</small>
              </span>
              <span className={styles.meta}>
                <b>{money(order.totalAmount)}</b>
                <small>{statusLabels[order.status] ?? order.status}</small>
              </span>
              <span className={styles.arrow} aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      ) : (
        <div className={styles.empty} role="status">
          <span aria-hidden="true">⌁</span>
          <h3>{Object.values(filters).some(Boolean) ? "Tidak ada transaksi yang cocok" : "Belum ada transaksi"}</h3>
          <p>{Object.values(filters).some(Boolean)
            ? "Ubah atau hapus filter untuk melihat transaksi lainnya."
            : "Transaksi FlexiPay yang tercatat akan muncul di sini."}</p>
        </div>
      )}
      <p className={styles.note}>Riwayat ini hanya menampilkan transaksi milik akun yang sedang login.</p>
    </section>
  );
}
