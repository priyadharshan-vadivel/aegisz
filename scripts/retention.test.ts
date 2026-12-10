// Run: npm test. Lead retention: cutoff maths, cron auth (fails closed), purge with a fake delete. No network.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { RETENTION_MONTHS, isAuthorizedCron, purgeExpiredLeads, retentionCutoff } from "../src/lib/server/retention.ts";

test("cutoff is 12 months before now", () => {
  assert.equal(RETENTION_MONTHS, 12);
  assert.equal(retentionCutoff(new Date("2026-12-11T03:00:00Z")).toISOString(), "2025-12-11T03:00:00.000Z");
});

test("cron auth: right bearer passes; wrong, missing or unset secret fails", () => {
  assert.equal(isAuthorizedCron("Bearer s3cret", "s3cret"), true);
  assert.equal(isAuthorizedCron("Bearer wrong!", "s3cret"), false);
  assert.equal(isAuthorizedCron("s3cret", "s3cret"), false);
  assert.equal(isAuthorizedCron(null, "s3cret"), false);
  assert.equal(isAuthorizedCron("Bearer ", ""), false);
  assert.equal(isAuthorizedCron("Bearer undefined", undefined), false);
});

test("purge deletes only leads older than the cutoff and returns a count", async () => {
  const now = new Date("2026-12-11T00:00:00Z");
  let rows = [
    { id: "old", createdAt: new Date("2025-11-01T00:00:00Z"), consentAt: new Date("2025-11-01T00:00:00Z") },
    { id: "recent", createdAt: new Date("2026-06-01T00:00:00Z"), consentAt: new Date("2026-06-01T00:00:00Z") },
    { id: "edge", createdAt: new Date("2025-12-12T00:00:00Z"), consentAt: new Date("2025-12-12T00:00:00Z") },
  ];
  const fakeDelete = async (cutoff: Date) => {
    const before = rows.length;
    rows = rows.filter((r) => !(r.createdAt < cutoff && r.consentAt < cutoff));
    return before - rows.length;
  };
  const { deleted, cutoff } = await purgeExpiredLeads(fakeDelete, now);
  assert.equal(deleted, 1);
  assert.equal(cutoff.toISOString(), "2025-12-11T00:00:00.000Z");
  assert.deepEqual(rows.map((r) => r.id), ["recent", "edge"]);
});

test("vercel.json schedules the purge daily; route logs a count only", () => {
  const cfg = JSON.parse(readFileSync("vercel.json", "utf8"));
  const job = cfg.crons.find((c: { path: string }) => c.path === "/api/cron/purge-leads");
  assert.ok(job, "cron entry missing");
  assert.match(job.schedule, /^\d+ \d+ \* \* \*$/);
  const route = readFileSync("src/app/api/cron/purge-leads/route.ts", "utf8");
  assert.doesNotMatch(route, /console\.\w+\([^)]*(email|name|phone|rows)/i);
});
