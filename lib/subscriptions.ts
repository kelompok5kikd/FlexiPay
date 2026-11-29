import "server-only";
import { randomUUID } from "node:crypto";
import { execute, queryRows } from "@/lib/postgres";

export type UserSubscription = {
  id: string;
  name: string;
  amount: number;
  billingCycle: "weekly" | "monthly" | "yearly";
  nextBillingDate: string;
  reminderDaysBefore: number;
  reminderEnabled: boolean;
  status: "active" | "inactive";
};

function mapSubscription(row: Record<string, unknown>): UserSubscription {
  return {
    id: String(row.id),
    name: String(row.name),
    amount: Number(row.amount),
    billingCycle: String(row.billing_cycle) as UserSubscription["billingCycle"],
    nextBillingDate: String(row.next_billing_date).slice(0, 10),
    reminderDaysBefore: Number(row.reminder_days_before),
    reminderEnabled: Boolean(row.reminder_enabled),
    status: String(row.status) as UserSubscription["status"],
  };
}

export async function listUserSubscriptions(userId: string): Promise<UserSubscription[]> {
  const rows = await queryRows(`SELECT id, name, amount, billing_cycle, next_billing_date,
      reminder_days_before, reminder_enabled, status
    FROM user_subscriptions WHERE user_id = $1 ORDER BY next_billing_date ASC`,
  [userId]);
  return rows.map(mapSubscription);
}

export async function createUserSubscription(input: {
  userId: string;
  name: string;
  amount: number;
  billingCycle: UserSubscription["billingCycle"];
  nextBillingDate: string;
  reminderDaysBefore: number;
  reminderEnabled: boolean;
}) {
  const id = randomUUID();
  await execute(`INSERT INTO user_subscriptions
    (id, user_id, name, amount, billing_cycle, next_billing_date, reminder_days_before, reminder_enabled)
    VALUES ($1, $2, $3, $4, $5, $6::date, $7, $8)`,
  [id, input.userId, input.name, input.amount, input.billingCycle, input.nextBillingDate, input.reminderDaysBefore, input.reminderEnabled]);
  return id;
}

export async function updateUserSubscription(input: {
  userId: string;
  subscriptionId: string;
  name: string;
  amount: number;
  billingCycle: UserSubscription["billingCycle"];
  nextBillingDate: string;
  reminderDaysBefore: number;
  reminderEnabled: boolean;
  status: UserSubscription["status"];
}) {
  return execute(`UPDATE user_subscriptions SET
      name = $1, amount = $2, billing_cycle = $3, next_billing_date = $4::date,
      reminder_days_before = $5, reminder_enabled = $6, status = $7,
      updated_at = $8
    WHERE id = $9 AND user_id = $10`,
  [
    input.name, input.amount, input.billingCycle, input.nextBillingDate,
    input.reminderDaysBefore, input.reminderEnabled, input.status, new Date().toISOString(),
    input.subscriptionId, input.userId,
  ]);
}

export async function deleteUserSubscription(userId: string, subscriptionId: string) {
  return execute("DELETE FROM user_subscriptions WHERE id = $1 AND user_id = $2", [subscriptionId, userId]);
}
