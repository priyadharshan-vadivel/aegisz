import { NextResponse } from "next/server";
import { submitLead } from "@/lib/server/submit";
import { formLimiter } from "@/lib/server/rate-limit";
import { signDownloadToken } from "@/lib/server/download-token";
import { dbSaveLead } from "@/lib/server/db";
import {
  clientMeta,
  debugErrors,
  emailConfig,
  missingEnv,
  readJson,
  resendSender,
  siteUrl,
  verifyTurnstile,
} from "@/lib/server/env";
import { bookingUrl } from "@/content/site";
import { TOO_LARGE } from "@/lib/server/guards";

export const runtime = "nodejs";

/** IAAC overview request. Saves the lead and emails the requester a signed 7-day download link. */
export async function POST(req: Request) {
  const cfg = emailConfig();
  const secret = process.env.DOWNLOAD_SECRET;
  // Email is how the PDF is delivered, so it's required here.
  if (!cfg || !secret) {
    const missing = missingEnv("RESEND_API_KEY", "CONTACT_TO_EMAIL", "CONTACT_FROM_EMAIL", "DOWNLOAD_SECRET");
    return NextResponse.json(
      {
        error: "not_configured",
        message: "The overview can't be sent from this site yet.",
        ...(debugErrors && { debug: `missing env: ${missing.join(", ")}` }),
      },
      { status: 503 },
    );
  }
  const saveLead = dbSaveLead();
  if (!saveLead) console.warn("[forms] DATABASE_URL not set: download leads are emailed only");
  const body = await readJson(req);
  if (body === TOO_LARGE) {
    return NextResponse.json({ error: "too_large", message: "That request is too large." }, { status: 413 });
  }
  const base = siteUrl();
  const result = await submitLead(
    body,
    clientMeta(req),
    {
      send: resendSender(cfg.apiKey, cfg.from),
      saveLead,
      verifyHuman: verifyTurnstile,
      limiter: formLimiter,
      toEmail: cfg.to,
      bookingUrl,
      debug: debugErrors,
    },
    (ref) => `${base}/api/download?t=${encodeURIComponent(signDownloadToken(secret, ref))}`,
  );
  return NextResponse.json(result.body, { status: result.status, headers: result.headers });
}
