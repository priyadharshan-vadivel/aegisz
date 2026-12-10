import { execSync } from "node:child_process";
import type { NextConfig } from "next";
import { robotsHeaders, securityHeaders } from "./src/lib/headers.ts";

// Build marker for the footer, so anyone can tell which build they are looking at. Shown on every
// non-production build (Vercel previews and local builds); never on production.
const sha = (() => {
  if (process.env.VERCEL_GIT_COMMIT_SHA) return process.env.VERCEL_GIT_COMMIT_SHA.slice(0, 7);
  try {
    return execSync("git rev-parse --short HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
  } catch {
    return "unknown";
  }
})();

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_BUILD_MARKER: process.env.VERCEL_ENV === "production" ? "" : sha,
  },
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
      { source: "/trust", destination: "/security", statusCode: 301 },
      { source: "/company", destination: "/", permanent: true },
      // The About page was folded into the homepage (Redesign Phase 1).
      { source: "/about", destination: "/", statusCode: 301 },
      // /design-services became offering 03's page on the Services stage.
      // statusCode, not permanent: `permanent: true` emits 308, and CLAUDE.md's
      // sitemap asks for a 301 here (it reserves 308 for the www -> apex hop).
      { source: "/design-services", destination: "/services/security-engineering", statusCode: 301 },
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: [...securityHeaders(process.env.NODE_ENV === "development", process.env.VERCEL_ENV === "preview"), ...robotsHeaders(process.env.VERCEL_ENV)] }];
  },
};

export default nextConfig;
