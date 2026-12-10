// Run: npm test (after `npm run build`). Starts the built site, then checks that every internal
// link in the header, mobile menu, no-JS menu and footer of every page answers 200 directly
// (no redirect), and that the main nav parents are plain hrefs in the server HTML (no JS needed).
import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { spawn, type ChildProcess } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";

const built = existsSync(path.join(process.cwd(), ".next", "BUILD_ID"));
const SKIP = { skip: built || process.env.BASE_URL ? false : "no build: run `npm run build` first" };
const PORT = 3199;
const BASE = process.env.BASE_URL ?? `http://127.0.0.1:${PORT}`;
let server: ChildProcess | undefined;

const get = (p: string) => fetch(new URL(p, BASE), { redirect: "manual" });

before(async () => {
  if (process.env.BASE_URL || !built) return;
  server = spawn(process.execPath, [path.join("node_modules", "next", "dist", "bin", "next"), "start", "-p", String(PORT), "-H", "127.0.0.1"], { stdio: "ignore" });
  for (let i = 0; i < 60; i++) {
    try {
      if ((await get("/")).status === 200) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("server did not start");
});
after(() => server?.kill());

const chrome = (html: string) =>
  [...html.matchAll(/<(header|footer)[\s>][\s\S]*?<\/\1>/g)].map((m) => m[0]).join("\n");
const hrefs = (html: string) =>
  new Set(
    [...chrome(html).matchAll(/<a\s[^>]*href="([^"]+)"/g)]
      .map((m) => m[1].replace(/&amp;/g, "&"))
      .filter((h) => h.startsWith("/") && !h.startsWith("//"))
      .map((h) => h.split("#")[0] || "/"),
  );

test("Services and Products are plain links in the server HTML", SKIP, async () => {
  const html = await (await get("/")).text();
  const header = html.match(/<header[\s\S]*?<\/header>/)?.[0] ?? "";
  for (const href of ["/services", "/products"]) {
    assert.match(header, new RegExp(`<a[^>]*href="${href}"`), `${href} missing from header HTML`);
  }
});

test("every header and footer link resolves 200 on every page", SKIP, async () => {
  const pages = new Set(["/"]);
  const root = hrefs(await (await get("/")).text());
  root.forEach((h) => pages.add(h));
  const bad: string[] = [];
  const checked = new Set<string>();
  for (const page of pages) {
    const res = await get(page);
    if (res.status !== 200) {
      bad.push(`${page} -> ${res.status}`);
      continue;
    }
    for (const link of hrefs(await res.text())) {
      if (checked.has(link)) continue;
      checked.add(link);
      const r = await get(link);
      if (r.status !== 200) bad.push(`${link} (linked from ${page}) -> ${r.status}`);
    }
  }
  assert.deepEqual(bad, [], `broken nav/footer links:\n${bad.join("\n")}`);
  assert.ok(checked.size >= 8, `only ${checked.size} links found; the crawl is not seeing the nav`);
});

test("policy pages are in the sitemap and linked from the footer; /trust and /about redirect", SKIP, async () => {
  const policies = ["/privacy", "/terms", "/cookies", "/security", "/accessibility"];
  const sitemap = await (await get("/sitemap.xml")).text();
  const footer = [...hrefs(await (await get("/")).text())];
  for (const p of policies) {
    assert.ok(sitemap.includes(`<loc>https://aegisz.in${p}</loc>`), `${p} missing from sitemap`);
    assert.ok(footer.includes(p), `${p} missing from header/footer links`);
  }
  const about = await get("/about");
  assert.equal(about.status, 301);
  assert.equal(new URL(about.headers.get("location")!, BASE).pathname, "/");
  const r = await get("/trust");
  assert.equal(r.status, 301);
  assert.equal(new URL(r.headers.get("location")!, BASE).pathname, "/security");
});
