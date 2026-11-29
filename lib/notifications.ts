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

async function createSubscriptionReminders(userId: string) {
  const subscriptions = await queryRows(`SELECT id, name, amount, next_billing_date, reminder_days_before
    FROM user_subscriptions
    WHERE user_id = $1 AND status = 'active' AND reminder_enabled = TRUE
      AND next_billing_date <= CURRENT_DATE + reminder_days_before
    ORDER BY next_billing_date ASC`,
  [userId]);

  await Promise.all(subscriptions.map((subscription) => {
    const dueDate = String(subscription.next_billing_date).slice(0, 10);
    const amount = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 })
      .format(Number(subscription.amount));
    return createUserNotification({
      userId,
      type: "subscription_reminder",
      title: "Pengingat pembayaran langganan",
      body: `${String(subscription.name)} sebesar ${amount} jatuh tempo pada ${dueDate}.`,
      relatedEntityId: String(subscription.id),
      dedupeKey: `subscription:${String(subscription.id)}:${dueDate}`,
    });
  }));
}

export async function listUserNotifications(userId: string): Promise<UserNotification[]> {
  await createSubscriptionReminders(userId);
  const rows = await queryRows(`SELECT id, type, title, body, related_entity_id, read_at, created_at
    FROM notifications WHERE user_id = $1 ORDER BY created_at DESC LIMIT 100`,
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
