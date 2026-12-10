// Run: npm test (after `npm run build`). Reads the prerendered pages: every JSON-LD block parses,
// and each public route has a unique title (<60), description (<155), one h1 and a canonical.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const APP = path.join(process.cwd(), ".next", "server", "app");
const built = existsSync(APP);
const SKIP = { skip: built ? false : "no build: run `npm run build` first" };

function htmlFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = path.join(dir, f);
    return statSync(p).isDirectory() ? htmlFiles(p) : p.endsWith(".html") ? [p] : [];
  });
}

const pages = built
  ? htmlFiles(APP)
      .map((file) => ({ route: "/" + path.relative(APP, file).split(path.sep).join("/").replace(/(^|\/)index\.html$|\.html$/g, ""), html: readFileSync(file, "utf8") }))
      .filter((p) => !/^\/(_not-found|_global-error|404|500)/.test(p.route) && !p.route.startsWith("/components-preview"))
  : [];

const decode = (t: string) => t.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const attr = (html: string, re: RegExp) => {
  const v = html.match(re)?.[1];
  return v === undefined ? v : decode(v);
};

test("there are public pages to check", SKIP, () => assert.ok(pages.length >= 14, `found ${pages.length}`));

test("every JSON-LD block is valid JSON with the expected shape", SKIP, () => {
  for (const { route, html } of pages) {
    const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
    assert.ok(blocks.length >= 2, `${route}: Organization and WebSite expected`);
    const types: string[] = [];
    for (const b of blocks) {
      const data = JSON.parse(b);
      assert.equal(data["@context"], "https://schema.org", route);
      types.push(data["@type"]);
      assert.ok(!/aggregateRating|"review"|"offers"|"price"|"Person"/.test(b), `${route}: forbidden schema type or field`);
      if (data["@type"] === "Organization") {
        assert.deepEqual(data.address, { "@type": "PostalAddress", addressRegion: "Tamil Nadu", addressCountry: "IN" });
        assert.deepEqual(
          data.sameAs,
          ["https://www.linkedin.com/company/aegisz-cybersecurity/", "https://www.instagram.com/aegisz.co/"],
          `${route}: sameAs`,
        );
      }
      if (data["@type"] === "BreadcrumbList") {
        data.itemListElement.forEach((it: { position: number; item: string }, i: number) => {
          assert.equal(it.position, i + 1);
          assert.ok(it.item.startsWith("https://aegisz.in"), `${route}: breadcrumb host`);
        });
      }
    }
    assert.ok(types.includes("Organization") && types.includes("WebSite"), `${route}: ${types}`);
    if (route !== "/") assert.ok(types.includes("BreadcrumbList"), `${route}: BreadcrumbList missing`);
    if (route === "/products/iaac") assert.ok(types.includes("SoftwareApplication"), `${route}: SoftwareApplication missing`);
  }
});

test("every route has a unique title <60, description <155, one h1 and a canonical", SKIP, () => {
  const titles = new Map<string, string>();
  for (const { route, html } of pages) {
    const title = attr(html, /<title>([^<]*)<\/title>/);
    const desc = attr(html, /<meta name="description" content="([^"]*)"/);
    const canonical = attr(html, /<link rel="canonical" href="([^"]*)"/);
    assert.ok(title && title.length < 60, `${route}: title "${title}" (${title?.length})`);
    assert.ok(desc && desc.length < 155, `${route}: description (${desc?.length})`);
    assert.equal(titles.get(title), undefined, `${route}: duplicate title with ${titles.get(title)}`);
    titles.set(title, route);
    assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, `${route}: h1 count`);
    assert.equal(canonical, "https://aegisz.in" + (route === "/" ? "" : route), `${route}: canonical`);
    assert.ok(attr(html, /<meta property="og:title" content="([^"]*)"/), `${route}: og:title`);
    assert.ok(attr(html, /<meta property="og:description" content="([^"]*)"/), `${route}: og:description`);
  }
});

import { robotsHeaders } from "../src/lib/headers.ts";

test("X-Robots-Tag: noindex everywhere except production", () => {
  const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
  assert.deepEqual(robotsHeaders("preview"), noindex);
  assert.deepEqual(robotsHeaders("development"), noindex);
  assert.deepEqual(robotsHeaders(undefined), noindex);
  assert.deepEqual(robotsHeaders("production"), []);
});

import { contentSecurityPolicy, securityHeaders } from "../src/lib/headers.ts";

test("CSP is strict outside script-src and style-src", () => {
  const csp = contentSecurityPolicy(false);
  const dir = (name: string) => csp.split("; ").find((d) => d.startsWith(name + " "));
  assert.equal(dir("default-src"), "default-src 'self'");
  assert.equal(dir("object-src"), "object-src 'none'");
  assert.equal(dir("base-uri"), "base-uri 'self'");
  assert.equal(dir("form-action"), "form-action 'self'");
  assert.equal(dir("frame-ancestors"), "frame-ancestors 'none'");
  assert.equal(dir("frame-src"), "frame-src https://challenges.cloudflare.com https://player.vimeo.com https://www.youtube-nocookie.com");
  assert.ok(dir("script-src")?.includes("https://challenges.cloudflare.com"));
  assert.ok(!csp.includes("unsafe-eval"), "no unsafe-eval in production");
  assert.ok(contentSecurityPolicy(true).includes("'unsafe-eval'"), "dev needs unsafe-eval");
  assert.ok(!/\*/.test(csp), "no wildcard sources");
});

test("the other security headers are present", () => {
  const h = Object.fromEntries(securityHeaders(false).map((x) => [x.key, x.value]));
  assert.equal(h["Strict-Transport-Security"], "max-age=31536000; includeSubDomains");
  assert.equal(h["X-Content-Type-Options"], "nosniff");
  assert.equal(h["X-Frame-Options"], "DENY");
  assert.equal(h["Referrer-Policy"], "strict-origin-when-cross-origin");
  assert.equal(h["Cross-Origin-Opener-Policy"], "same-origin");
  for (const f of ["camera", "microphone", "geolocation", "payment"]) assert.ok(h["Permissions-Policy"].includes(`${f}=()`), f);
});
