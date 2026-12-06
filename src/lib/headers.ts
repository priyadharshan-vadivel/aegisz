/*
 * Response headers, built for next.config.ts. Import-free so `node --test` can run it.
 * next.config.ts reads these at build time, and Vercel sets VERCEL_ENV per deployment:
 * "production" only for the production deployment, "preview" for every other one. A local
 * build has no VERCEL_ENV, which counts as non-production (noindex) on purpose.
 */

export type Header = { key: string; value: string };

/** Previews and local builds must never be indexed. Production sends nothing. */
export function robotsHeaders(vercelEnv: string | undefined): Header[] {
  return vercelEnv === "production" ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
}
