import "server-only";
import { randomUUID } from "node:crypto";
import { createUserNotification } from "@/lib/notifications";
import { queryRows, withTransaction } from "@/lib/postgres";

export type ComplaintStatus = "submitted" | "in_review" | "waiting_customer" | "resolved" | "closed";
export type ComplaintCategory = "transaksi" | "akun" | "tagihan" | "teknis" | "lainnya";
type ComplaintHistory = { status: ComplaintStatus; note: string; changedAt: string };
type ComplaintRow = {
  id: string;
  ticket_number: string;
  category: ComplaintCategory;
  subject: string;
  description: string;
  status: ComplaintStatus;
  submitted_at: string;
  updated_at: string;
  user_id?: string;
  full_name?: string;
  email?: string;
};

export type UserComplaint = {
  id: string;
  ticketNumber: string;
  category: ComplaintCategory;
  subject: string;
  description: string;
  status: ComplaintStatus;
  submittedAt: string;
  updatedAt: string;
  history: ComplaintHistory[];
};

export type AdminComplaint = UserComplaint & { userId: string; fullName: string; email: string };

async function mapWithHistory(rows: ComplaintRow[], admin = false) {
  if (!rows.length) return [];
  const ids = rows.map((row) => row.id);
  const histories = await queryRows(`SELECT complaint_id, status, note, changed_at
    FROM complaint_status_history WHERE complaint_id = ANY($1::text[]) ORDER BY changed_at ASC`,
  [ids]);
  const historyByComplaint = new Map<string, ComplaintHistory[]>();
  for (const item of histories) {
    const key = String(item.complaint_id);
    const list = historyByComplaint.get(key) ?? [];
    list.push({ status: String(item.status) as ComplaintStatus, note: String(item.note), changedAt: String(item.changed_at) });
    historyByComplaint.set(key, list);
  }
  return rows.map((row) => ({
    id: String(row.id),
    ticketNumber: String(row.ticket_number),
    category: row.category,
    subject: String(row.subject),
    description: String(row.description),
    status: row.status,
    submittedAt: String(row.submitted_at),
    updatedAt: String(row.updated_at),
    history: historyByComplaint.get(String(row.id)) ?? [],
    ...(admin ? { userId: String(row.user_id), fullName: String(row.full_name), email: String(row.email) } : {}),
  }));
}

export async function listUserComplaints(userId: string): Promise<UserComplaint[]> {
  const rows = await queryRows<ComplaintRow>(`SELECT id, ticket_number, category, subject, description, status, submitted_at, updated_at
    FROM complaints WHERE user_id = $1 ORDER BY submitted_at DESC`,
  [userId]);
  return await mapWithHistory(rows) as UserComplaint[];
}

export async function createUserComplaint(input: {
  userId: string;
  category: ComplaintCategory;
  subject: string;
  description: string;
}) {
  const id = randomUUID();
  const ticketNumber = `FP-CP-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${randomUUID().slice(0, 8).toUpperCase()}`;
  const now = new Date().toISOString();
  await withTransaction(async (client) => {
    await client.query(`INSERT INTO complaints (id, user_id, ticket_number, category, subject, description)
      VALUES ($1, $2, $3, $4, $5, $6)`,
    [id, input.userId, ticketNumber, input.category, input.subject, input.description]);
    await client.query(
      "INSERT INTO complaint_status_history (id, complaint_id, status, note) VALUES ($1, $2, 'submitted', $3)",
      [randomUUID(), id, "Pengaduan berhasil diterima."],
    );
    await createUserNotification({
      userId: input.userId,
      type: "complaint",
      title: "Pengaduan diterima",
      body: `Laporan ${ticketNumber} sudah tercatat dan menunggu peninjauan.`,
      relatedEntityId: id,
      dedupeKey: `complaint:${id}:submitted`,
    }, client);
  });
  return { id, ticketNumber, status: "submitted" as const, submittedAt: now };
}

export async function listAdminComplaints(): Promise<AdminComplaint[]> {
  const rows = await queryRows<ComplaintRow>(`SELECT complaints.id, complaints.user_id, complaints.ticket_number,
      complaints.category, complaints.subject, complaints.description, complaints.status,
      complaints.submitted_at, complaints.updated_at, users.full_name, users.email
    FROM complaints JOIN users ON users.id = complaints.user_id
    ORDER BY complaints.updated_at DESC`);
  return await mapWithHistory(rows, true) as AdminComplaint[];
}

export async function updateAdminComplaint(input: {
  adminId: string;
  complaintId: string;
  status: ComplaintStatus;
  note: string;
}) {
  return withTransaction(async (client) => {
    const result = await client.query(
      "SELECT user_id FROM complaints WHERE id = $1 FOR UPDATE",
      [input.complaintId],
    );
    const complaint = result.rows[0];
    if (!complaint) return false;
    const now = new Date().toISOString();
    await client.query(`UPDATE complaints SET status = $1, updated_at = $2,
      resolved_at = CASE WHEN $1 = 'resolved' THEN $2 ELSE NULL END WHERE id = $3`,
    [input.status, now, input.complaintId]);
    await client.query(`INSERT INTO complaint_status_history (id, complaint_id, admin_id, status, note)
      VALUES ($1, $2, $3, $4, $5)`,
    [randomUUID(), input.complaintId, input.adminId, input.status, input.note]);
    await createUserNotification({
      userId: String(complaint.user_id),
      type: "complaint_update",
      title: "Pembaruan pengaduan",
      body: `Laporan mendapat balasan admin: ${input.note}`,
      relatedEntityId: input.complaintId,
      dedupeKey: `complaint:${input.complaintId}:${randomUUID()}`,
    }, client);
    return true;
  });
}
