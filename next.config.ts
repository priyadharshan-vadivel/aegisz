import type { NextConfig } from "next";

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
      // The "Who we serve" tiles were removed on the Home stage, so this used to
      // land on a dead anchor. It goes to the homepage instead.
      { source: "/industries", destination: "/", permanent: true },
      { source: "/company", destination: "/#about", permanent: true },
      // /design-services became offering 03's page on the Services stage.
      { source: "/design-services", destination: "/services/security-engineering", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
