import "server-only";
import { DatabaseSync as NodeDatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { createHash, randomBytes, randomInt, scryptSync, timingSafeEqual, randomUUID } from "node:crypto";

type SqliteStatement = { run: (...values: unknown[]) => { changes: number }; get: (...values: unknown[]) => Record<string, unknown> | undefined; all: () => Record<string, unknown>[] };
type SqliteDatabase = { exec: (sql: string) => void; prepare: (sql: string) => SqliteStatement };
const DatabaseSync = NodeDatabaseSync as unknown as new (path: string) => SqliteDatabase;

const dataDirectory = join(process.cwd(), "data");
mkdirSync(dataDirectory, { recursive: true });
const db = new DatabaseSync(join(dataDirectory, "flexipay.db"));
const pinChangeMaxAttempts = 5;
const pinChangeWindowMs = 15 * 60 * 1000;
const pinChangeLockMs = 15 * 60 * 1000;
const pinResetMaxAttempts = 5;
const pinResetExpiryMs = 10 * 60 * 1000;
const pinResetRequestCooldownMs = 60 * 1000;
db.exec(`
  PRAGMA busy_timeout = 10000;
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL COLLATE NOCASE UNIQUE,
    phone TEXT NOT NULL UNIQUE,
    pin_hash TEXT NOT NULL,
    account_status TEXT NOT NULL DEFAULT 'active' CHECK (account_status IN ('active', 'pending_verification', 'suspended')),
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
  CREATE TABLE IF NOT EXISTS user_sessions (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    refresh_token_hash TEXT NOT NULL UNIQUE,
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    expires_at TEXT NOT NULL,
    revoked_at TEXT
  );
  CREATE TABLE IF NOT EXISTS registration_events (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    event_type TEXT NOT NULL CHECK (event_type IN ('account_created')),
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
  CREATE TABLE IF NOT EXISTS user_profiles (
    user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    birth_date TEXT,
    address TEXT,
    avatar_url TEXT,
    avatar_mime TEXT,
    updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
  CREATE TABLE IF NOT EXISTS user_security_settings (
    user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    pin_updated_at TEXT,
    failed_pin_attempts INTEGER NOT NULL DEFAULT 0 CHECK (failed_pin_attempts >= 0),
    attempt_window_started_at TEXT,
    locked_until TEXT
  );
  CREATE TABLE IF NOT EXISTS security_audit_logs (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    event_type TEXT NOT NULL CHECK (event_type IN ('transaction_pin_changed', 'transaction_pin_change_failed')),
    occurred_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
  CREATE TABLE IF NOT EXISTS pin_reset_challenges (
    user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    otp_hash TEXT NOT NULL,
    otp_salt TEXT NOT NULL,
    attempts INTEGER NOT NULL DEFAULT 0 CHECK (attempts >= 0),
    created_at TEXT NOT NULL,
    expires_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS security_audit_logs_user_time_idx
    ON security_audit_logs(user_id, occurred_at);
  INSERT OR IGNORE INTO user_profiles (user_id, full_name)
    SELECT id, full_name FROM users;
`);

const sessionColumns = db.prepare("PRAGMA table_info(user_sessions)").all().map((column) => String(column.name));
if (!sessionColumns.includes("created_at")) {
  db.exec("ALTER TABLE user_sessions ADD COLUMN created_at TEXT NOT NULL DEFAULT ''");
  db.exec("UPDATE user_sessions SET created_at = strftime('%Y-%m-%dT%H:%M:%fZ', expires_at, '-7 days') WHERE created_at = ''");
}

// Upgrade the earlier password-based local schema without retaining submitted passwords.
let userColumns = db.prepare("PRAGMA table_info(users)").all().map((column) => String(column.name));
if (userColumns.includes("password_hash")) {
  if (!userColumns.includes("pin_hash")) {
    try { db.exec("ALTER TABLE users ADD COLUMN pin_hash TEXT"); }
    catch {
      const latestColumns = db.prepare("PRAGMA table_info(users)").all().map((column) => String(column.name));
      if (!latestColumns.includes("pin_hash")) throw new Error("Tidak bisa menyiapkan kolom PIN FlexiPay.");
    }
  }
  db.exec("UPDATE users SET password_hash = ''");
  db.exec("ALTER TABLE users DROP COLUMN password_hash");
  userColumns = db.prepare("PRAGMA table_info(users)").all().map((column) => String(column.name));
}

export type AuthUser = { id: string; fullName: string; email: string; phone: string; createdAt: string; avatarUrl: string | null };
export const normalizeEmail = (email: string) => email.trim().toLowerCase();
const hashPin = (pin: string, salt = randomBytes(16).toString("hex")) => {
  const derived = scryptSync(pin, salt, 64).toString("hex");
  return `${salt}:${derived}`;
};
const pinMatches = (pin: string, stored: string) => {
  const [salt, expectedHex] = stored.split(":");
  if (!salt || !expectedHex) return false;
  const expected = Buffer.from(expectedHex, "hex");
  const actual = scryptSync(pin, salt, expected.length);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
};
const hashPinResetOtp = (otp: string, salt = randomBytes(16).toString("hex")) => ({
  salt,
  hash: scryptSync(otp, salt, 32).toString("hex"),
});
const pinResetOtpMatches = (otp: string, salt: string, expectedHex: string) => {
  const expected = Buffer.from(expectedHex, "hex");
  const actual = scryptSync(otp, salt, expected.length);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
};
const tokenHash = (token: string) => createHash("sha256").update(token).digest("hex");

export function registerUser(input: { fullName: string; email: string; phone: string; pin: string }) {
  const id = randomUUID();
  db.exec("BEGIN IMMEDIATE");
  try {
    db.prepare("INSERT INTO users (id, full_name, email, phone, pin_hash) VALUES (?, ?, ?, ?, ?)")
      .run(id, input.fullName.trim(), normalizeEmail(input.email), input.phone.trim(), hashPin(input.pin));
    db.prepare("INSERT INTO user_profiles (user_id, full_name) VALUES (?, ?)").run(id, input.fullName.trim());
    db.prepare("INSERT INTO registration_events (id, user_id, event_type) VALUES (?, ?, 'account_created')").run(randomUUID(), id);
    db.exec("COMMIT");
    return { success: true as const };
  } catch (error) {
    db.exec("ROLLBACK");
    const message = error instanceof Error ? error.message : "";
    if (message.includes("users.email")) return { success: false as const, reason: "email" as const };
    if (message.includes("users.phone")) return { success: false as const, reason: "phone" as const };
    throw error;
  }
}

export function verifyUserPin(userId: string, pin: string) {
  const row = db.prepare("SELECT pin_hash, account_status FROM users WHERE id=?").get(userId);
  return Boolean(row && row.account_status === "active" && row.pin_hash && pinMatches(pin, String(row.pin_hash)));
}

export function changeUserTransactionPin(userId: string, currentPin: string, newPin: string) {
  db.exec("BEGIN IMMEDIATE");
  try {
    const user = db.prepare("SELECT pin_hash, account_status FROM users WHERE id=?").get(userId);
    if (!user || user.account_status !== "active" || !user.pin_hash) {
      db.exec("ROLLBACK");
      return { success: false as const, reason: "account_unavailable" as const };
    }

    const now = Date.now();
    const nowIso = new Date(now).toISOString();
    const settings = db.prepare("SELECT failed_pin_attempts, attempt_window_started_at, locked_until FROM user_security_settings WHERE user_id=?").get(userId);
    const lockedUntil = settings?.locked_until ? Date.parse(String(settings.locked_until)) : 0;
    if (lockedUntil > now) {
      db.exec("ROLLBACK");
      return { success: false as const, reason: "locked" as const, retryAfterSeconds: Math.ceil((lockedUntil - now) / 1000) };
    }

    const windowStartedAt = settings?.attempt_window_started_at ? Date.parse(String(settings.attempt_window_started_at)) : 0;
    const withinWindow = windowStartedAt > 0 && now - windowStartedAt < pinChangeWindowMs;
    const previousAttempts = withinWindow ? Number(settings?.failed_pin_attempts ?? 0) : 0;

    if (!pinMatches(currentPin, String(user.pin_hash))) {
      const failedAttempts = previousAttempts + 1;
      const nextWindowStart = withinWindow ? String(settings?.attempt_window_started_at) : nowIso;
      const nextLockedUntil = failedAttempts >= pinChangeMaxAttempts ? new Date(now + pinChangeLockMs).toISOString() : null;
      db.prepare(`INSERT INTO user_security_settings (user_id, failed_pin_attempts, attempt_window_started_at, locked_until)
        VALUES (?, ?, ?, ?)
        ON CONFLICT(user_id) DO UPDATE SET failed_pin_attempts=excluded.failed_pin_attempts,
          attempt_window_started_at=excluded.attempt_window_started_at, locked_until=excluded.locked_until`)
        .run(userId, failedAttempts, nextWindowStart, nextLockedUntil);
      db.prepare("INSERT INTO security_audit_logs (id, user_id, event_type, occurred_at) VALUES (?, ?, 'transaction_pin_change_failed', ?)")
        .run(randomUUID(), userId, nowIso);
      db.exec("COMMIT");
      return nextLockedUntil
        ? { success: false as const, reason: "locked" as const, retryAfterSeconds: pinChangeLockMs / 1000 }
        : { success: false as const, reason: "invalid_current_pin" as const };
    }

    db.prepare("UPDATE users SET pin_hash=? WHERE id=?").run(hashPin(newPin), userId);
    db.prepare(`INSERT INTO user_security_settings (user_id, pin_updated_at, failed_pin_attempts, attempt_window_started_at, locked_until)
      VALUES (?, ?, 0, NULL, NULL)
      ON CONFLICT(user_id) DO UPDATE SET pin_updated_at=excluded.pin_updated_at,
        failed_pin_attempts=0, attempt_window_started_at=NULL, locked_until=NULL`)
      .run(userId, nowIso);
    db.prepare("INSERT INTO security_audit_logs (id, user_id, event_type, occurred_at) VALUES (?, ?, 'transaction_pin_changed', ?)")
      .run(randomUUID(), userId, nowIso);
    db.exec("COMMIT");
    return { success: true as const };
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

export function createTransactionPinResetOtp(email: string) {
  const otp = randomInt(0, 1_000_000).toString().padStart(6, "0");
  const { salt, hash } = hashPinResetOtp(otp);
  const now = Date.now();
  const nowIso = new Date(now).toISOString();
  const expiresAt = new Date(now + pinResetExpiryMs).toISOString();

  db.exec("BEGIN IMMEDIATE");
  try {
    const user = db.prepare("SELECT id FROM users WHERE lower(email) = ? AND account_status = 'active'")
      .get(normalizeEmail(email));
    if (!user) {
      db.exec("ROLLBACK");
      return { success: false as const, reason: "account_unavailable" as const };
    }

    const existing = db.prepare("SELECT created_at FROM pin_reset_challenges WHERE user_id = ?")
      .get(user.id);
    if (existing && Date.now() - Date.parse(String(existing.created_at)) < pinResetRequestCooldownMs) {
      db.exec("ROLLBACK");
      return { success: false as const, reason: "rate_limited" as const };
    }

    db.prepare(`INSERT INTO pin_reset_challenges (user_id, otp_hash, otp_salt, attempts, created_at, expires_at)
      VALUES (?, ?, ?, 0, ?, ?)
      ON CONFLICT(user_id) DO UPDATE SET otp_hash=excluded.otp_hash, otp_salt=excluded.otp_salt,
        attempts=0, created_at=excluded.created_at, expires_at=excluded.expires_at`)
      .run(user.id, hash, salt, nowIso, expiresAt);
    db.exec("COMMIT");
    return { success: true as const, otp };
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

export function resetUserTransactionPin(email: string, otp: string, newPin: string) {
  db.exec("BEGIN IMMEDIATE");
  try {
    const challenge = db.prepare(`SELECT users.id AS user_id, pin_reset_challenges.otp_hash,
      pin_reset_challenges.otp_salt, pin_reset_challenges.attempts, pin_reset_challenges.expires_at
      FROM users JOIN pin_reset_challenges ON pin_reset_challenges.user_id = users.id
      WHERE lower(users.email) = ? AND users.account_status = 'active'`)
      .get(normalizeEmail(email));
    if (!challenge || Date.parse(String(challenge.expires_at)) <= Date.now()) {
      db.exec("ROLLBACK");
      return { success: false as const, reason: "invalid_or_expired" as const };
    }
    if (Number(challenge.attempts) >= pinResetMaxAttempts) {
      db.exec("ROLLBACK");
      return { success: false as const, reason: "locked" as const };
    }
    if (!pinResetOtpMatches(otp, String(challenge.otp_salt), String(challenge.otp_hash))) {
      db.prepare("UPDATE pin_reset_challenges SET attempts = attempts + 1 WHERE user_id = ?")
        .run(challenge.user_id);
      db.exec("COMMIT");
      return { success: false as const, reason: "invalid_or_expired" as const };
    }

    const nowIso = new Date().toISOString();
    db.prepare("UPDATE users SET pin_hash = ? WHERE id = ?").run(hashPin(newPin), challenge.user_id);
    db.prepare("DELETE FROM pin_reset_challenges WHERE user_id = ?").run(challenge.user_id);
    db.prepare(`INSERT INTO user_security_settings (user_id, pin_updated_at, failed_pin_attempts, attempt_window_started_at, locked_until)
      VALUES (?, ?, 0, NULL, NULL)
      ON CONFLICT(user_id) DO UPDATE SET pin_updated_at=excluded.pin_updated_at,
        failed_pin_attempts=0, attempt_window_started_at=NULL, locked_until=NULL`)
      .run(challenge.user_id, nowIso);
    db.prepare("UPDATE user_sessions SET revoked_at = ? WHERE user_id = ? AND revoked_at IS NULL")
      .run(nowIso, challenge.user_id);
    db.prepare("INSERT INTO security_audit_logs (id, user_id, event_type, occurred_at) VALUES (?, ?, 'transaction_pin_changed', ?)")
      .run(randomUUID(), challenge.user_id, nowIso);
    db.exec("COMMIT");
    return { success: true as const };
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

export function createSession(email: string, pin: string) {
  const row = db.prepare(`SELECT users.id, users.full_name, users.email, users.phone, users.created_at,
    users.pin_hash, users.account_status, user_profiles.avatar_url, user_profiles.updated_at AS profile_updated_at
    FROM users LEFT JOIN user_profiles ON user_profiles.user_id = users.id WHERE users.email = ?`)
    .get(normalizeEmail(email));
  if (!row || row.account_status !== "active" || !row.pin_hash || !pinMatches(pin, String(row.pin_hash))) return null;
  const rawToken = randomBytes(32).toString("base64url");
  const expiry = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString();
  db.prepare("INSERT INTO user_sessions (id, user_id, refresh_token_hash, created_at, expires_at) VALUES (?, ?, ?, ?, ?)")
    .run(randomUUID(), row.id, tokenHash(rawToken), new Date().toISOString(), expiry);
  const avatarUrl = row.avatar_url ? `/api/profile/photo?v=${encodeURIComponent(String(row.profile_updated_at ?? ""))}` : null;
  return { token: rawToken, user: { id: String(row.id), fullName: String(row.full_name), email: String(row.email), phone: String(row.phone), createdAt: String(row.created_at), avatarUrl } satisfies AuthUser };
}

export function getUserForSession(token: string | undefined): AuthUser | null {
  if (!token) return null;
  const row = db.prepare(`SELECT users.id, users.full_name, users.email, users.phone, users.created_at,
    user_profiles.avatar_url, user_profiles.updated_at AS profile_updated_at FROM user_sessions
    JOIN users ON users.id = user_sessions.user_id
    LEFT JOIN user_profiles ON user_profiles.user_id = users.id
    WHERE user_sessions.refresh_token_hash = ? AND user_sessions.revoked_at IS NULL
      AND user_sessions.expires_at > ? AND users.account_status = 'active'`)
    .get(tokenHash(token), new Date().toISOString());
  const avatarUrl = row?.avatar_url ? `/api/profile/photo?v=${encodeURIComponent(String(row.profile_updated_at ?? ""))}` : null;
  return row ? { id: String(row.id), fullName: String(row.full_name), email: String(row.email), phone: String(row.phone), createdAt: String(row.created_at), avatarUrl } : null;
}

export function updateUserProfile(userId: string, fullName: string, avatarMime?: string, avatarFilename?: string) {
  const normalizedName = fullName.trim().replace(/\s+/g, " ");
  db.exec("BEGIN IMMEDIATE");
  try {
    db.prepare("UPDATE users SET full_name = ? WHERE id = ?").run(normalizedName, userId);
    db.prepare(`INSERT INTO user_profiles (user_id, full_name, avatar_url, avatar_mime, updated_at)
      VALUES (?, ?, ?, ?, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
      ON CONFLICT(user_id) DO UPDATE SET full_name = excluded.full_name,
        avatar_url = COALESCE(excluded.avatar_url, user_profiles.avatar_url),
        avatar_mime = COALESCE(excluded.avatar_mime, user_profiles.avatar_mime),
        updated_at = strftime('%Y-%m-%dT%H:%M:%fZ','now')`)
      .run(userId, normalizedName, avatarMime ? avatarFilename ?? null : null, avatarMime ?? null);
    db.exec("COMMIT");
    return { success: true as const };
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

export function getUserProfilePhoto(userId: string) {
  const row = db.prepare("SELECT avatar_url, avatar_mime FROM user_profiles WHERE user_id = ?").get(userId);
  if (!row?.avatar_url || !row.avatar_mime) return null;
  return { mimeType: String(row.avatar_mime), filename: String(row.avatar_url) };
}

export function revokeSession(token: string | undefined) {
  if (!token) return;
  db.prepare("UPDATE user_sessions SET revoked_at = ? WHERE refresh_token_hash = ? AND revoked_at IS NULL")
    .run(new Date().toISOString(), tokenHash(token));
}
