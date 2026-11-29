"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";

type HistoryItem = { status: string; note: string; changedAt: string };
type Complaint = {
  id: string;
  ticketNumber: string;
  category: string;
  subject: string;
  description: string;
  status: string;
  submittedAt: string;
  updatedAt: string;
  history: HistoryItem[];
};

const statusLabels: Record<string, string> = {
  submitted: "Terkirim",
  in_review: "Dalam peninjauan",
  waiting_customer: "Menunggu tanggapanmu",
  resolved: "Selesai",
  closed: "Ditutup",
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Jakarta" }).format(new Date(value));
}

export function ComplaintCenter() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const fetchComplaints = useCallback(async (): Promise<Complaint[]> => {
    const response = await fetch("/api/complaints", { cache: "no-store" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error ?? "Pengaduan belum dapat dimuat.");
    return result.complaints;
  }, []);

  useEffect(() => {
    let active = true;
    const refresh = () => {
      fetchComplaints().then((items) => {
        if (active) {
          setComplaints(items);
          setError("");
          setLoading(false);
        }
      }).catch((cause: unknown) => {
        if (active) {
          setError(cause instanceof Error ? cause.message : "Pengaduan belum dapat dimuat.");
          setLoading(false);
        }
      });
    };
    refresh();
    const timer = window.setInterval(refresh, 30_000);
    return () => { active = false; window.clearInterval(timer); };
  }, [fetchComplaints]);

  function retryLoad() {
    setLoading(true);
    fetchComplaints().then((items) => {
      setComplaints(items);
      setError("");
    }).catch((cause: unknown) => {
      setError(cause instanceof Error ? cause.message : "Pengaduan belum dapat dimuat.");
    }).finally(() => setLoading(false));
  }

  async function submitComplaint(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSending(true);
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    try {
      const response = await fetch("/api/complaints", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: form.get("category"),
          subject: form.get("subject"),
          description: form.get("description"),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Pengaduan belum dapat dikirim.");
      formElement.reset();
      setComplaints(await fetchComplaints());
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Pengaduan belum dapat dikirim.");
    } finally {
      setSending(false);
    }
  }

  return <div className="complaint-layout">
    <section className="complaint-form-card">
      <span className="complaint-kicker">LAPORAN BARU</span><h2>Ceritakan kendalamu</h2>
      <form onSubmit={submitComplaint}>
        <label>Kategori<select name="category" required defaultValue=""><option value="" disabled>Pilih kategori</option><option value="transaksi">Transaksi</option><option value="akun">Akun</option><option value="tagihan">Tagihan</option><option value="teknis">Kendala teknis</option><option value="lainnya">Lainnya</option></select></label>
        <label>Judul laporan<input name="subject" required minLength={3} maxLength={120} placeholder="Ringkas masalah yang dialami" /></label>
        <label>Uraian masalah<textarea name="description" required minLength={10} maxLength={4000} rows={6} placeholder="Jelaskan masalah dan informasi yang membantu admin menanganinya." /></label>
        {error && <p className="complaint-error" role="alert">{error}</p>}
        <button type="submit" disabled={sending}>{sending ? "Mengirim…" : "Kirim pengaduan"} <span>→</span></button>
      </form>
    </section>
    <section className="complaint-list-card" aria-labelledby="complaint-list-title" aria-busy={loading}>
      <header><span className="complaint-kicker">RIWAYAT PELAPORAN</span><h2 id="complaint-list-title">Laporan saya</h2></header>
      {loading ? <p className="complaint-empty" role="status">Memuat laporan…</p>
        : complaints.length === 0 ? <p className="complaint-empty">Belum ada pengaduan. Laporan yang kamu kirim akan muncul di sini.</p>
          : <div className="complaint-list">{complaints.map((complaint) => <article key={complaint.id}>
            <header><div><span className="complaint-ticket">{complaint.ticketNumber}</span><h3>{complaint.subject}</h3></div><b className={`complaint-status complaint-status-${complaint.status}`}>{statusLabels[complaint.status] ?? complaint.status}</b></header>
            <p className="complaint-meta">{complaint.category} · Dikirim {formatDate(complaint.submittedAt)}</p>
            <p className="complaint-description">{complaint.description}</p>
            <div className="complaint-timeline"><strong>Perkembangan laporan</strong>{complaint.history.map((item, index) => <div key={`${item.changedAt}-${index}`}><span className="complaint-timeline-dot" /><p><b>{statusLabels[item.status] ?? item.status}</b><small>{item.note}</small><time>{formatDate(item.changedAt)}</time></p></div>)}</div>
          </article>)}</div>}
      {error && loading === false && complaints.length === 0 && <button className="complaint-retry" type="button" onClick={retryLoad}>Coba lagi memuat laporan</button>}
    </section>
  </div>;
}
