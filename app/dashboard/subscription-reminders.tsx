"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import styles from "./subscription-reminders.module.css";

type Subscription = {
  id: string;
  name: string;
  amount: number;
  billingCycle: "weekly" | "monthly" | "yearly";
  nextBillingDate: string;
  reminderDaysBefore: number;
  reminderEnabled: boolean;
  status: "active" | "inactive";
};

const cycleLabels = { weekly: "Mingguan", monthly: "Bulanan", yearly: "Tahunan" };
const currency = (amount: number) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(amount);

export function SubscriptionReminders() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [editing, setEditing] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchSubscriptions = useCallback(async (): Promise<Subscription[]> => {
    const response = await fetch("/api/subscriptions", { cache: "no-store" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error ?? "Langganan belum dapat dimuat.");
    return result.subscriptions;
  }, []);

  useEffect(() => {
    let active = true;
    fetchSubscriptions().then((items) => {
      if (active) {
        setSubscriptions(items);
        setError("");
        setLoading(false);
      }
    }).catch((cause: unknown) => {
      if (active) {
        setError(cause instanceof Error ? cause.message : "Langganan belum dapat dimuat.");
        setLoading(false);
      }
    });
    return () => { active = false; };
  }, [fetchSubscriptions]);

  function retryLoad() {
    setLoading(true);
    fetchSubscriptions().then((items) => {
      setSubscriptions(items);
      setError("");
    }).catch((cause: unknown) => {
      setError(cause instanceof Error ? cause.message : "Langganan belum dapat dimuat.");
    }).finally(() => setLoading(false));
  }

  async function saveSubscription(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSaving(true);
    const form = new FormData(event.currentTarget);
    const input = {
      name: String(form.get("name") ?? ""),
      amount: Number(form.get("amount")),
      billingCycle: String(form.get("billingCycle")),
      nextBillingDate: String(form.get("nextBillingDate")),
      reminderDaysBefore: Number(form.get("reminderDaysBefore")),
      reminderEnabled: form.get("reminderEnabled") === "on",
      status: editing?.status ?? "active",
    };
    try {
      const response = await fetch(editing ? `/api/subscriptions/${encodeURIComponent(editing.id)}` : "/api/subscriptions", {
        method: editing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Langganan belum dapat disimpan.");
      setEditing(null);
      setSubscriptions(await fetchSubscriptions());
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Langganan belum dapat disimpan.");
    } finally {
      setSaving(false);
    }
  }

  async function removeSubscription(id: string) {
    setError("");
    try {
      const response = await fetch(`/api/subscriptions/${encodeURIComponent(id)}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Langganan belum dapat dihapus.");
      setSubscriptions((items) => items.filter((item) => item.id !== id));
      if (editing?.id === id) setEditing(null);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Langganan belum dapat dihapus.");
    }
  }

  const today = new Date().toISOString().slice(0, 10);
  return <section className={styles.section} aria-labelledby="subscription-reminders-title" aria-busy={loading || saving}>
    <header className={styles.heading}>
      <div><span>JADWAL BERKALA</span><h2 id="subscription-reminders-title">Pengingat langganan</h2><p>Catat layanan berulang dan lihat pengingat di pusat notifikasi.</p></div>
    </header>
    {error && <div className={styles.error} role="alert"><p>{error}</p><button type="button" onClick={retryLoad}>Coba lagi</button></div>}
    {!loading && subscriptions.length === 0 && <p className={styles.empty}>Belum ada langganan. Tambahkan layanan agar jadwal tagihannya mudah dipantau.</p>}
    {subscriptions.length > 0 && <ul className={styles.list}>{subscriptions.map((subscription) => <li key={subscription.id}>
      <div><strong>{subscription.name}</strong><span>{currency(subscription.amount)} · {cycleLabels[subscription.billingCycle]}</span><small>Tagihan berikutnya: {subscription.nextBillingDate} · Pengingat {subscription.reminderEnabled ? `${subscription.reminderDaysBefore} hari sebelumnya` : "nonaktif"} · {subscription.status === "active" ? "Aktif" : "Dijeda"}</small></div>
      <div className={styles.actions}><button type="button" onClick={() => setEditing(subscription)}>Ubah</button><button type="button" onClick={() => void removeSubscription(subscription.id)}>Hapus</button></div>
    </li>)}</ul>}
    <form className={styles.form} onSubmit={saveSubscription} key={editing?.id ?? "new"}>
      <h3>{editing ? "Ubah langganan" : "Catat langganan"}</h3>
      <label>Nama layanan<input name="name" defaultValue={editing?.name ?? ""} minLength={2} maxLength={100} required placeholder="Contoh: Internet rumah" /></label>
      <div className={styles.formGrid}>
        <label>Nominal per tagihan (Rp)<input name="amount" type="number" min="1" step="1" defaultValue={editing?.amount ?? ""} required /></label>
        <label>Siklus<select name="billingCycle" defaultValue={editing?.billingCycle ?? "monthly"}><option value="weekly">Mingguan</option><option value="monthly">Bulanan</option><option value="yearly">Tahunan</option></select></label>
      </div>
      <div className={styles.formGrid}>
        <label>Tagihan berikutnya<input name="nextBillingDate" type="date" min={editing ? undefined : today} defaultValue={editing?.nextBillingDate ?? ""} required /></label>
        <label>Pengingat sebelum jatuh tempo<select name="reminderDaysBefore" defaultValue={editing?.reminderDaysBefore ?? 3}>{[0,1,2,3,5,7,14,30].map((days) => <option key={days} value={days}>{days === 0 ? "Pada hari jatuh tempo" : `${days} hari sebelumnya`}</option>)}</select></label>
      </div>
      <label className={styles.checkbox}><input type="checkbox" name="reminderEnabled" defaultChecked={editing?.reminderEnabled ?? true} /> Aktifkan pengingat dalam aplikasi</label>
      {editing && <label>Status<select name="status" value={editing.status} onChange={(event) => setEditing({ ...editing, status: event.target.value as Subscription["status"] })}><option value="active">Aktif</option><option value="inactive">Dijeda</option></select></label>}
      <div className={styles.formActions}><button type="submit" disabled={saving}>{saving ? "Menyimpan…" : editing ? "Simpan perubahan" : "Tambah langganan"}</button>{editing && <button type="button" onClick={() => setEditing(null)}>Batal</button>}</div>
    </form>
  </section>;
}
