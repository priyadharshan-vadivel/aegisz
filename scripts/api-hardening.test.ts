// Run: npm test. Body cap, Turnstile fail-closed, no echo of free text, control-character stripping.
import { test } from "node:test";
import assert from "node:assert/strict";
import { MAX_BODY_BYTES, TOO_LARGE, readJsonCapped, turnstileWithoutSecret } from "../src/lib/server/guards.ts";
import { submitContact, type Deps } from "../src/lib/server/submit.ts";
import { MemoryRateLimiter } from "../src/lib/server/rate-limit.ts";
import { contactSubject, validateContact } from "../src/lib/forms.ts";
import { contactConfirmationMail, overviewMail, type Mail } from "../src/lib/server/templates.ts";

const post = (body: BodyInit, headers: Record<string, string> = {}) =>
  new Request("http://x.test/api/contact", { method: "POST", body, headers });
const good = {
  name: "Asha Rao", email: "asha@acme.in", company: "Acme Corp", phoneCountry: "+91", phone: "9876543210",
  interest: "iaac-questions", message: "hi", consent: true, turnstileToken: "ok",
};
const meta = { ip: "203.0.113.9", ipHash: "abc", userAgent: "t", at: new Date() };

test("body: normal JSON passes, invalid JSON is null", async () => {
  assert.deepEqual(await readJsonCapped(post(JSON.stringify({ a: 1 }))), { a: 1 });
  assert.equal(await readJsonCapped(post("{nope")), null);
});

test("body: over the cap is TOO_LARGE, declared or streamed", async () => {
  const big = JSON.stringify({ message: "x".repeat(MAX_BODY_BYTES) });
  assert.equal(await readJsonCapped(post(big)), TOO_LARGE, "real size");
  assert.equal(await readJsonCapped(post("{}", { "content-length": String(MAX_BODY_BYTES + 1) })), TOO_LARGE, "declared size");
  const stream = new ReadableStream({
    start(c) {
      c.enqueue(new TextEncoder().encode('{"m":"' + "y".repeat(MAX_BODY_BYTES)));
      c.close();
    },
  });
  const req = new Request("http://x.test/", { method: "POST", body: stream, duplex: "half" } as RequestInit);
  assert.equal(await readJsonCapped(req), TOO_LARGE, "no content-length");
});

test("turnstile: a missing secret rejects in production only", () => {
  assert.equal(turnstileWithoutSecret("production"), "reject");
  assert.equal(turnstileWithoutSecret("preview"), "skip");
  assert.equal(turnstileWithoutSecret(undefined), "skip");
});

test("pipeline: a failed human check stops everything and reveals nothing", async () => {
  const sent: Mail[] = [];
  const d: Deps = {
    send: async (m) => void sent.push(m),
    saveLead: async () => ({ id: "1" }),
    verifyHuman: async () => "human verification is not configured",
    limiter: new MemoryRateLimiter(5, 600_000),
    toEmail: "o@aegisz.in",
    bookingUrl: "https://cal.id/x",
  };
  const r = await submitContact(good, meta, d);
  assert.equal(r.status, 400);
  assert.deepEqual(r.body, { error: "verification_failed", message: "We couldn't verify you're human. Please try again." });
  assert.equal(sent.length, 0);
});

test("email: mail to the typed address never repeats the name or message", () => {
  const v = validateContact({ ...good, name: "Win a prize at evil.example", message: "buy now" });
  assert.ok(v.ok);
  const mails = [contactConfirmationMail(v.data, "o@aegisz.in"), overviewMail(v.data, "https://aegisz.in/api/download?t=x", "o@aegisz.in", "https://cal.id/x")];
  for (const m of mails) {
    assert.ok(!m.html.includes("evil.example") && !m.text.includes("evil.example"), m.subject);
    assert.ok(!m.html.includes("buy now") && !m.text.includes("buy now"), m.subject);
  }
});

test("single-line fields lose line breaks and control characters", () => {
  const v = validateContact({ ...good, name: "Asha\r\nBcc: x@y.z", company: "Acme\u0000\u0007 Corp", role: "CISO\n" });
  assert.ok(v.ok);
  assert.equal(v.data.name, "Asha Bcc: x@y.z");
  assert.equal(v.data.company, "Acme Corp");
  assert.equal(v.data.role, "CISO");
  assert.ok(!/[\r\n]/.test(contactSubject(v.data)));
});
