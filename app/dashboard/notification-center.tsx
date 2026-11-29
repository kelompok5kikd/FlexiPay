"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import styles from "./notification-center.module.css";

type NotificationItem = {
  id: string;
  type: string;
  title: string;
  body: string;
  relatedEntityId: string | null;
  readAt: string | null;
  createdAt: string;
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Jakarta",
  }).format(new Date(value));
}

export function NotificationCenter() {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchNotifications = useCallback(async (): Promise<NotificationItem[]> => {
    const response = await fetch("/api/notifications", { cache: "no-store" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error ?? "Notifikasi belum dapat dimuat.");
    return result.notifications;
  }, []);

  useEffect(() => {
    let active = true;
    const refresh = () => {
      fetchNotifications().then((items) => {
        if (active) {
          setNotifications(items);
          setError("");
          setLoading(false);
        }
      }).catch((cause: unknown) => {
        if (active) {
          setError(cause instanceof Error ? cause.message : "Notifikasi belum dapat dimuat.");
          setLoading(false);
        }
      });
    };
    refresh();
    const timer = window.setInterval(refresh, 60_000);
    return () => { active = false; window.clearInterval(timer); };
  }, [fetchNotifications]);

  function retryLoad() {
    setLoading(true);
    fetchNotifications().then((items) => {
      setNotifications(items);
      setError("");
    }).catch((cause: unknown) => {
      setError(cause instanceof Error ? cause.message : "Notifikasi belum dapat dimuat.");
    }).finally(() => setLoading(false));
  }

  async function markAsRead(id: string) {
    setError("");
    try {
      const response = await fetch(`/api/notifications/${encodeURIComponent(id)}`, { method: "PATCH" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Notifikasi belum dapat diperbarui.");
      setError("");
      setNotifications((items) => items.map((item) => item.id === id ? { ...item, readAt: new Date().toISOString() } : item));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Notifikasi belum dapat diperbarui.");
    }
  }

  return <section className={styles.section} aria-labelledby="notification-center-title" aria-busy={loading}>
    <header className={styles.heading}>
      <div><span>PUSAT INFORMASI</span><h2 id="notification-center-title">Notifikasi</h2></div>
      <span className={styles.count}>{notifications.filter((item) => !item.readAt).length} belum dibaca</span>
    </header>
    {error && <div className={styles.error} role="alert"><p>{error}</p><button type="button" onClick={retryLoad}>Coba lagi</button></div>}
    {loading ? <p className={styles.empty} role="status">Memuat notifikasi…</p>
      : notifications.length === 0 ? <p className={styles.empty}>Belum ada notifikasi FlexiPay.</p>
        : <ul className={styles.list}>{notifications.map((item) => <li className={item.readAt ? styles.read : styles.unread} key={item.id}>
          <div className={styles.itemHeading}><strong>{item.title}</strong><time dateTime={item.createdAt}>{formatDate(item.createdAt)}</time></div>
          <p>{item.body}</p>
          {item.type.startsWith("complaint") && <Link className={styles.relatedLink} href="/pengaduan">Lihat pengaduan</Link>}
          {item.type === "installment_payment" && <Link className={styles.relatedLink} href="/dashboard#dashboard-bills">Lihat tagihan</Link>}
          {!item.readAt && <button type="button" onClick={() => void markAsRead(item.id)}>Tandai dibaca</button>}
        </li>)}</ul>}
  </section>;
}
