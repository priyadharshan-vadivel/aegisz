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

const TURNSTILE = "https://challenges.cloudflare.com";

/**
 * Content-Security-Policy. Everything is strict except script-src and style-src, which keep
 * 'unsafe-inline': Next's App Router prerenders inline bootstrap scripts
 * (`self.__next_f.push(...)`) into every page's HTML and framer-motion writes style attributes.
 * A nonce would fix scripts but forces every page to render per request, which this static
 * site does not want. JSON-LD blocks are data, not script, and are not affected.
 * 'unsafe-eval' is development only (React's debugging needs it).
 */
export function contentSecurityPolicy(isDev: boolean): string {
  return [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} ${TURNSTILE}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    `connect-src 'self' ${TURNSTILE}`,
    `frame-src ${TURNSTILE}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");
}

export function securityHeaders(isDev: boolean): Header[] {
  return [
    { key: "Content-Security-Policy", value: contentSecurityPolicy(isDev) },
    { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
    { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  ];
}
