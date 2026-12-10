import { NextResponse } from "next/server";
import { dbDeleteLeadsOlderThan } from "@/lib/server/db";
import { isAuthorizedCron, purgeExpiredLeads } from "@/lib/server/retention";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const noStore = { "Cache-Control": "no-store" };

/** Daily Vercel Cron (vercel.json): deletes leads older than 12 months. Logs a count only, never lead data. */
export async function GET(req: Request) {
  if (!isAuthorizedCron(req.headers.get("authorization"), process.env.CRON_SECRET)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401, headers: noStore });
  }
  const del = dbDeleteLeadsOlderThan();
  if (!del) {
    console.warn("[retention] DATABASE_URL not set: nothing to purge");
    return NextResponse.json({ deleted: 0, configured: false }, { headers: noStore });
  }
  try {
    const { deleted } = await purgeExpiredLeads(del);
    console.log(`[retention] purged ${deleted} lead(s) older than 12 months`);
    return NextResponse.json({ deleted }, { headers: noStore });
  } catch {
    console.error("[retention] purge failed");
    return NextResponse.json({ error: "purge_failed" }, { status: 500, headers: noStore });
  }
}
