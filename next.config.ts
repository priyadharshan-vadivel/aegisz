import type { NextConfig } from "next";
import { robotsHeaders } from "./src/lib/headers.ts";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The gated PDF lives outside /public; ship it with the download function.
  outputFileTracingIncludes: { "/api/download": ["./private/**/*"] },
  async redirects() {
    return [
      // Apex is canonical. `permanent: true` emits 308, which keeps the method on the hop.
      // Needs www.aegisz.in attached to this Vercel project (see HANDOFF).
      { source: "/:path*", has: [{ type: "host", value: "www.aegisz.in" }], destination: "https://aegisz.in/:path*", permanent: true },
      // The "Who we serve" tiles were removed on the Home stage, so this used to
      // land on a dead anchor. It goes to the homepage instead.
      { source: "/industries", destination: "/", permanent: true },
      { source: "/company", destination: "/#about", permanent: true },
      // /design-services became offering 03's page on the Services stage.
      // statusCode, not permanent: `permanent: true` emits 308, and CLAUDE.md's
      // sitemap asks for a 301 here (it reserves 308 for the www -> apex hop).
      { source: "/design-services", destination: "/services/security-engineering", statusCode: 301 },
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: [...securityHeaders, ...robotsHeaders(process.env.VERCEL_ENV)] }];
  },
};

export default nextConfig;
