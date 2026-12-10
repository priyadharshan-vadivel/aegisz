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
export function contentSecurityPolicy(isDev: boolean, isPreview = false): string {
  // Vercel injects its feedback toolbar into preview deployments only. Allowing it there keeps
  // the console free of false CSP violations; production never includes this host.
  const live = isPreview ? " https://vercel.live" : "";
  return [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} ${TURNSTILE}${live}`,
    `style-src 'self' 'unsafe-inline'${live}`,
    `img-src 'self' data:${isPreview ? " https://vercel.live https://vercel.com blob:" : ""}`,
    `font-src 'self'${isPreview ? " https://vercel.live https://assets.vercel.com" : ""}`,
    `connect-src 'self' ${TURNSTILE}${isPreview ? " https://vercel.live wss://ws-us3.pusher.com" : ""}`,
    `frame-src ${TURNSTILE} https://player.vimeo.com https://www.youtube-nocookie.com${live}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");
}

export function securityHeaders(isDev: boolean, isPreview = false): Header[] {
  return [
    { key: "Content-Security-Policy", value: contentSecurityPolicy(isDev, isPreview) },
    { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
    { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  ];
}
