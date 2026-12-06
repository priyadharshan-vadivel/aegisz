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
        assert.ok(Array.isArray(data.sameAs), `${route}: sameAs must be an array`);
      }
      if (data["@type"] === "BreadcrumbList") {
        data.itemListElement.forEach((it: { position: number; item: string }, i: number) => {
          assert.equal(it.position, i + 1);
          assert.ok(it.item.startsWith("https://aegisz.in"), `${route}: breadcrumb host`);
        });
      }
    }
    assert.ok(types.includes("Organization") && types.includes("WebSite"), `${route}: ${types}`);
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
