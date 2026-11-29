import "server-only";
import { randomUUID } from "node:crypto";
import { execute, queryRows, type DbClient } from "@/lib/postgres";

export type UserNotification = {
  id: string;
  type: string;
  title: string;
  body: string;
  relatedEntityId: string | null;
  readAt: string | null;
  createdAt: string;
};

export async function createUserNotification(input: {
  userId: string;
  type: string;
  title: string;
  body: string;
  relatedEntityId?: string | null;
  dedupeKey?: string | null;
}, client?: DbClient) {
  const sql = `INSERT INTO notifications (id, user_id, type, title, body, related_entity_id, dedupe_key)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    ON CONFLICT (user_id, dedupe_key) DO NOTHING`;
  const values = [
    randomUUID(),
    input.userId,
    input.type,
    input.title,
    input.body,
    input.relatedEntityId ?? null,
    input.dedupeKey ?? null,
  ];
  if (client) await client.query(sql, values);
  else await execute(sql, values);
}

export async function listUserNotifications(userId: string): Promise<UserNotification[]> {
  const rows = await queryRows(`SELECT id, type, title, body, related_entity_id, read_at, created_at
    FROM notifications WHERE user_id = $1 AND type <> 'subscription_reminder'
    ORDER BY created_at DESC LIMIT 100`,
  [userId]);
  return rows.map((row) => ({
    id: String(row.id),
    type: String(row.type),
    title: String(row.title),
    body: String(row.body),
    relatedEntityId: row.related_entity_id == null ? null : String(row.related_entity_id),
    readAt: row.read_at == null ? null : String(row.read_at),
    createdAt: String(row.created_at),
  }));
}

export async function markUserNotificationRead(userId: string, notificationId: string) {
  return execute(`UPDATE notifications SET read_at = COALESCE(read_at, $1)
    WHERE id = $2 AND user_id = $3`,
  [new Date().toISOString(), notificationId, userId]);
}
