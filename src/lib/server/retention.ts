import { timingSafeEqual } from "node:crypto";

/* Lead retention: the Privacy Notice promises deletion 12 months after an enquiry. Pure logic, unit-tested. */

export const RETENTION_MONTHS = 12;

/** The moment before which a lead is too old to keep: `now` minus RETENTION_MONTHS (UTC calendar months). */
export function retentionCutoff(now: Date, months = RETENTION_MONTHS): Date {
  const d = new Date(now.getTime());
  d.setUTCMonth(d.getUTCMonth() - months);
  return d;
}

/**
 * Vercel Cron sends `Authorization: Bearer <CRON_SECRET>`. Fails closed: no secret configured means no access.
 * Constant-time compare so the secret cannot be guessed byte by byte.
 */
export function isAuthorizedCron(authHeader: string | null, secret: string | undefined): boolean {
  if (!secret?.trim() || !authHeader) return false;
  const want = Buffer.from(`Bearer ${secret}`);
  const got = Buffer.from(authHeader);
  return got.length === want.length && timingSafeEqual(got, want);
}

/** Deletes leads whose created_at and consent_at are both before the cutoff; returns how many went. */
export type DeleteOlderThan = (cutoff: Date) => Promise<number>;

export async function purgeExpiredLeads(deleteOlderThan: DeleteOlderThan, now = new Date()) {
  const cutoff = retentionCutoff(now);
  const deleted = await deleteOlderThan(cutoff);
  return { deleted, cutoff };
}
