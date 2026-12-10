# HANDOFF — AegisZ website rebuild

## LAUNCHED (2026-12-11) — read first
- `main` = PR #2 merge `344b213`, tagged **`v2026.12`**. The old site is tagged **`old-site-2025`** (`15f2c37`); to roll
  back, redeploy that tag's commit from Vercel → Deployments (or revert the merge commit).
- Branches `redesign-2026`, `hotfix-claims`, `repositioning` deleted (local and remote; all were fully in `main`).
  Remaining: `main` (GitHub default) and `old-static-site` (left alone). New work: branch from `main`, open a PR.
- Live check after launch: `https://aegisz.in` 200, `www` 308 → apex, CSP + HSTS present, no `X-Robots-Tag`, no
  "Preview build" footer, `/privacy` shows automatic deletion, `/api/cron/purge-leads` 401 without the secret.
  Vercel serving `main` on aegisz.in confirms it is the production branch.
- Not verified by Claude: globe/video in a real browser, Connect's four Cal ID options, a real enquiry reaching
  contact@aegisz.in, and the first cron run (Vercel → Project → Cron Jobs / Logs: look for `purged N lead(s)`).
- `www` sends HSTS `max-age=63072000` (Vercel's own) while the app sends 31536000; harmless, reconcile with the
  CLAUDE.md value when submitting to the preload list.

**Google Search Console (steps for you):**
1. search.google.com/search-console → Add property → **Domain** → `aegisz.in`.
2. Add the TXT record it shows in DNS (Cloudflare/Hostinger, wherever DNS is managed), then Verify.
3. Sitemaps → enter `https://aegisz.in/sitemap.xml` → Submit. Status should read "Success" within a day.
4. URL Inspection → `https://aegisz.in/` → Request indexing; repeat for `/services`, `/products/iaac`, `/contact`.
5. Old URLs (`/about`, `/design-services`, `/trust`, `/industries`) redirect; check Pages → "Page with redirect" in a
   week and leave them, that is expected.

## Launch job (2026-12-11)
**Retention (done):** `vercel.json` cron calls `GET /api/cron/purge-leads` daily at 21:30 UTC (03:00 IST). It needs
`Authorization: Bearer $CRON_SECRET` (401 otherwise, including when the secret is unset). It deletes leads whose
`created_at` and `consent_at` are both older than 12 months and logs only `purged N lead(s)`. Test: `scripts/retention.test.ts`.
Resend logs and inbox copies are not purged: delete them by hand. `/privacy` says deletion is automatic; effective 11 December 2026.

**Production env vars (Vercel → Settings → Environment Variables → Production):**
`DATABASE_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `DOWNLOAD_SECRET`,
`NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, **`CRON_SECRET` (new: random 32+ chars, `openssl rand -hex 32`)**.
Turnstile fails closed in production, so a missing Turnstile key rejects every lead.

**Pre-merge check (local `VERCEL_ENV=production` build):** every sitemap route 200; `/about` 301 `/`, `/design-services` 301
`/services/security-engineering`, `/industries` 308 `/`, `/trust` 301 `/security`, www 308 apex; CSP, HSTS, nosniff,
X-Frame-Options, Referrer-Policy, Permissions-Policy, COOP present; no X-Robots-Tag; robots, sitemap, llms.txt,
security.txt, manifest, OG image served; JSON-LD parsed by `seo.test.ts`; 109/109 tests.

**Live domain blocker (found 2026-12-11):** `https://aegisz.in` answers **307 → https://www.aegisz.in** (Vercel domain
setting), and our code sends www → apex (308). Together they loop. Before merging: Vercel → Project → Settings →
Domains → make `aegisz.in` the primary (no redirect) and set `www.aegisz.in` to "Redirect to aegisz.in" (308).
Cloudflare proxies in front of Vercel (`Server: cloudflare`); check that it has no page rule or redirect of its own.

## Legal/policy upgrade + social links + final recheck (done 2026-12-10, pushed)

**NEEDS LEGAL REVIEW** (lawyer to read `/privacy`, `/cookies`, `/terms`, `/security`, `/accessibility` before launch). Every open item:
- `/privacy`: **Registered address [to be confirmed by AegisZ]** (shown on the page as that placeholder).
- `/privacy`: **retention "12 months from our last contact, unless a longer period is required by law" [CEO to confirm]**. Nothing in the code deletes leads after 12 months: someone must purge the `leads` table (Neon) on that schedule, or a scheduled job must be added.
- `/terms`: **courts of Tamil Nadu [to be confirmed by AegisZ]** (shown on the page as that placeholder).
- `/privacy`: breach wording commits to telling affected people and the Data Protection Board "without delay, as the DPDP Rules require"; no hour count is stated. Lawyer to confirm.
- `/privacy`: "providers may process data outside India"; Neon/Vercel regions are still not confirmed.
- `/privacy`: Cal ID booking details are described as received by us and used only for the meeting.
- `/cookies`: no banner, on the basis that the only cookies (Vimeo's Cloudflare `__cf_bm`, `cf_clearance`, `__cf_ob`) are strictly necessary security cookies. Lawyer to confirm that reading.
- `/security`: existing commitments (3 business days, 90 days, safe harbor) unchanged.

**Done**
- Footer: LinkedIn + Instagram as inline SVG icons (`aria-label`, new tab, `noopener noreferrer`); `social` in `src/content/site.ts` also feeds Organization `sameAs` (test asserts both) and `llms.txt`. Legal row: Privacy · Cookies · Terms · Responsible Disclosure · Accessibility + "Privacy contact: contact@aegisz.in".
- Consent: exact wording in `CONSENT_TEXT` (`src/lib/forms.ts`), label rendered from it with "Privacy Notice" linked; checkbox `required`, never pre-ticked; server rejects without it (422) and stores `consent_at`. New tests: exact wording, Sandbox 422 / consent_at saved.
- `/privacy` is now "Privacy Notice" (DPDP Act 2023 + Rules 2025): who we are, itemised data + purpose, consent basis, processors (Vercel, Neon, Resend, Turnstile, Vimeo, Cal ID), retention, rights, privacy contact (Priyadharshan Vadivel, 90-day grievances, Data Protection Board), security + breach, children, changes. `POLICY_EFFECTIVE` = 10 December 2026.
- `/cookies` rewritten from a real-browser audit (`qa/cookies.mjs`, untracked; headed Chrome, production build, Turnstile test key): site's own cookies/local/session storage empty on every page; Turnstile set none; Vimeo (already `dnt=1`) sets only Cloudflare security cookies. No banner.
- `/terms`: intellectual property, external links (Cal ID, LinkedIn, Instagram, Dedcell), no warranty, limitation of liability, governing law India + courts placeholder. `/accessibility`: known limits (Turnstile, Vimeo, Cal ID), how to report.
- `security.txt`: Expires 2027-12-05 (future), `Policy: https://aegisz.in/security` already present.
- **Regression fixed:** the docked mini-player was off-screen since the CSS scroll-scale change (a transform on an ancestor traps `position: fixed`); `.scroll-scale:has([data-mini-player])` drops the animation while docked.
- a11y: IAAC guardrails `<dl>` structure, Partnerships in-text link underlined. Every checked page now scores 100 for accessibility.

**Final recheck (local production build):** 18 PASS / 0 FAIL. Home Lighthouse mobile 90/100/100/69, desktop 100/100/100/69. SEO 69 is only `is-crawlable`, because non-production builds send noindex on purpose. Cal ID returns 403 to scripts but 200 in Chrome.

## Phase 1b (CEO review fixes) — done, pushed, WAITING FOR REVIEW
- **Partner:** the other relationship has ended and is removed everywhere (code, docs, logo file); `git grep -i` finds none.
  `/partnerships` shows Dedcell Security only, links to Home's "Why", keeps the availability disclaimer.
- **Booking:** `src/content/booking.ts` holds the four Cal ID events (read from cal.id/priyadharshan-aegisz).
  `BookingCards` renders them in the Connect dialog (compact) and as `/contact`'s "Book a call" block; each opens in a
  new tab with `rel="noopener noreferrer"`. `content/connect.ts` is gone; form `interests` are unchanged (the enquiry
  form still uses every value, so none were removed).
- **Home:** whole globe (beside the headline from `lg`, dimmed behind it below), loaded after idle (`GlobeLazy`);
  Vision/Mission gap 354/561/482 px -> 176/176/240 px; How we work is five steps with the CEO's lines.
- **Services:** hub and sub-pages in Home's design; no offering descriptions or process (links to `/#process`).
  Security engineering keeps its summary and engagements. ProcessSteps is now unused outside `/components-preview`.
- **Footer:** logo + line, the four main links, contact details, one legal row.
- **Video:** no file in `public/media/`, so Vimeo stays (muted autoplay on view, Vimeo's own Unmute, mini-player).
- **Perf:** framer-motion is off the shared path (CSS reveals via `RevealObserver`, CSS scroll-driven scale, CSS mobile
  menu, no `template.tsx`). Only `/products/iaac` and `/products/cyber-sandbox` still load it (wrapped in
  `MotionProvider` on IAAC). Home first-load JS 183 -> 127 kB.
- **Lighthouse (local):** desktop 100/100/100/100. Mobile accessibility, best practices and SEO 100, LCP 1.0 s, CLS 0,
  performance 80-93 (median about 84). **Not proven at 90:** `/privacy`, a plain text page, scores 78-79 on the same
  laptop, so the local floor is below 90. Confirm with PageSpeed Insights once a build is publicly reachable
  (previews sit behind Vercel login).
- **Pending approval:** the small new lines listed in `docs/copy.md` ("Drafted in Phase 1b").
- **Not touched:** `/products/iaac` still has its own 01-03 "How IAAC works" steps.

## Redesign Phase 1 (Home) — done, pushed, WAITING FOR CEO REVIEW
Do not start other pages until Priyadharshan has reviewed Home.

**Goal:** apple.com-style direction (see CLAUDE.md "Design system"); orange only in the logo.

**Done:** tokens and type scale; header with Connect; real-colour globe (`HeroGlobe`, texture `lib/earthTexture.ts`);
Home = hero, vision, mission, film, why, how we work, offerings, principles, team, closing; muted autoplay film with
mini-player (hidden over team, footer and dialogs); `/about` deleted with a 301; portraits cut out locally (rembg,
temp venv, not a project dependency) onto one plate; IAAC/Sandbox, intent paths, marquee and Job B scroll files removed.

**QA:** headed Chrome 375/768/1440: no overflow, one h1, film autoplays muted and docks, reduced motion loads no
player, Explore and Connect work. Text pairs AA. Lint, typecheck, 103 tests, build pass.
**Lighthouse Home:** desktop 100/100/100/100, LCP 0.3 s. Mobile accessibility, best practices and SEO 100, LCP about
0.9 s, CLS 0.003, but **mobile performance is below the 90 target (76-87 across repeated runs)** on total blocking
time. `/services` (no globe) scores the same, so the cost is site-wide JS, not the globe. The local benchmark index
is only about 1000, so simulated mobile figures are shaky: run PageSpeed Insights on the preview to confirm.

**Design passes:** hallmark `sloplint` on Home (render tier not run: no puppeteer-core): fixed one raw colour
(gate 48); waived gate 20 (no stamp, keep AegisZ brand), gate 41 (false positive) and 26b (`Button` has `:active`).
unslop audit (signs list): left on purpose, because the brief asks for them: ExtraBold huge headings, centred hero,
scroll-linked scale, the period in the tagline. Hairline not used: no figure was wanted.

**Decisions:** other pages inherit the new palette through tokens but are not restyled. Session ran on Sonnet 5.5,
not Opus. `frontend-design` skill updated from github.com/anthropics/skills into ~/.claude/skills.

**Left for Phase 2 / questions for the CEO:**
- `/services` still repeats the four offerings and the process, and `/partnerships` makes much the same point as Home's
  "Why" sentence (pillar 3 wording); restyle Services, Products, Partnerships, Contact.
- The globe rises from below the headline and sits behind the button; say if the headline should sit on top of it.
- Two geometric logo PNGs in the OneDrive `public/brand/` were not adopted.
- Legal: privacy and cookie pages now disclose Vimeo loading on scroll (no click). Include in the legal review.
- "Book a demo" left the header; it remains on other pages and as "Book an IAAC demo" in Connect.
- Approve or reword the drafted Home lines listed in `docs/copy.md`.
- Satyajith's source photo is 400 px; send a larger one for a sharper portrait.

---

## Job A: fixes, sticky video, fact updates (done 2026-12-10)

- **Audit report** removed from history (it was never pushed) and `docs/AUDIT-*.md` is gitignored; the file stays on disk.
- **Mini-player** (Home only): `useMiniPlayer.ts` + `<VideoSlot dockable />`, hand-rolled Vimeo postMessage, no new dependency, no CSP change (`frame-src` already allows Vimeo). "Close" lasts until the page is reloaded; nothing is stored, so the Cookie Notice stays true.
- **Testing the video:** Vimeo returns 401 to headless Chromium. Use installed Chrome, headed (`chromium.launch({ channel: "chrome", headless: false })`).
- **Facts:** Jejo J is "Co-Founder"; phone is +91 79049 47207; operator is "AegisZ, a proprietorship concern of Priyadharshan Vadivel" (Privacy, Terms).
- **JSON-LD:** BreadcrumbList on every inner page, SoftwareApplication on IAAC; `seo.test.ts` enforces both. `/security` is no longer numbered.
- **Job B** (scroll experience) is still uncommitted in `C:aegisz-work`: `ScrollKit.tsx`, `src/lib/scroll/`. Left untouched.

## Which build am I seeing?

- The footer of every non-production build ends with **"Preview build <short SHA>"** (Vercel previews and local builds; never production). Compare it with `git log -1 --format=%h` on `redesign-2026`.
- **Real preview:** Vercel builds every push; check `https://api.github.com/repos/priyadharshan-vadivel/aegisz/commits/<sha>/status`. Latest checked: success.
- **LAN copy:** `http://192.168.31.184:3100` is served from `C:egisz-work` with `cd C:egisz-work && npm run build && npm run serve:lan`. Restart after every pull or commit: it serves the last build only. The old OneDrive folder is stale and must not be served.
- **Vision/Mission video:** set in `src/content/video.ts` (`vimeo` id, `youtube` id, or `src` MP4 under `public/media/`). Vimeo `1252908156` is wired; it loads only after a click. Unlisted Vimeo videos may need a privacy hash; if it won't play, make the video embeddable.
- **Directors' portraits:** Satyajith Palliyil and Vadivel S are in `public/team/*.webp`. Which photo is whose was confirmed for Satyajith from his own profile document; Vadivel S is the other one. Check both captions.

## Pre-launch fixes (read this first; it overrides older notes below)

**NEEDS LEGAL REVIEW before launch:** `/privacy`, `/terms`, `/cookies`, `/security` and `/accessibility` are drafts written from what the code does. Have a lawyer read all five before the site goes live.

**Facts the owner must supply** (none are invented; the pages avoid or soften each):
- Registered address of the proprietorship (none is published).
- Grievance officer / data contact name and contact details, if the DPDP Rules require one published (pages give contact@aegisz.in only).
- Data retention period (Privacy says "as long as we need it, then delete; sooner on request", no number).
- Where the Neon database and Vercel project are hosted (Privacy says providers "may" process outside India).
- Court jurisdiction for the Terms (Terms say "laws of India" only).
- Whether an accessibility audit has been done (the statement claims none).
- The `/security` page keeps its existing commitments (3 business days, 90 days, safe harbor); legal should confirm them.

**Done this job**
- **Nav bug.** Not reproducible: the production build (and the pushed commit 7f6cd71) opened Services and Products with no console or CSP errors at 375 and 1440, with touch, and with JS off. Note the preview was still serving 7f6cd71, which has no CSP at all, so CSP was not the cause there. Hardened anyway: top-level nav and mobile menu are plain `<a>` full page loads (no client-router/RSC dependency), the mobile menu has a `<noscript>` link list, and previews allow the Vercel toolbar host in the CSP only (`VERCEL_ENV=preview`). `scripts/links.test.ts` fails if any header/footer link is not a direct 200, or if a policy page is missing from the sitemap/footer. If the CEO still sees it, get the browser, device and exact URL.
- Hero CTA is "Connect with us" (`ConnectDialog.tsx`, native `<dialog>`, falls back to `/contact` without JS). Options live in `src/content/connect.ts`; the one new allow-listed interest is `iaac-demo` (`src/lib/forms.ts`).
- Vision now comes before Mission on Home, About and `docs/copy.md`.
- Leadership is four people (`company.leadership`). **The Directors' photos do not exist** on `main`, `old-static-site` or the live site, portraits were supplied later and are now in `public/team/`; there is no monogram fallback any more.
- `/trust` became `/security` (301 from the old path); `security.txt` and `securityEmail` now use contact@aegisz.in.

**Trap:** this folder is on OneDrive, which locks `node_modules`. Work was done in a clone at `C:egisz-work` and pushed to `redesign-2026`; run `git pull` in the OneDrive folder to catch up. Do not `git worktree remove` a tree whose `node_modules` is a junction: it deletes the target's contents.


## Stage 5c (done, pushed) — read first
- **/about and /partnerships are built** (profile-verbatim; partner logos WebP; sitemap entries added; nav/footer already had them). `company.overview` now holds only the profile's three sentences; the two unsupported lines were removed. Contact dropdown labels are the exact offering names (email tags unchanged).
- **AI-look rework** (ruled rows, no numerals/pills/icons/bordered cards): /products, /products/iaac, /products/cyber-sandbox, /contact. /services and its 3 sub-pages were already editorial from Stage 4, so left as is. Real step numbers (IAAC how-it-works) kept.
- **Waived/not run:** hallmark, unslop and hairline were applied by hand to these rules, not run as tools, to save tokens; run them in Stage 6 if wanted. WordReveal word spans read as low contrast to a naive script (scroll-dimmed colour blend); known, by design.
- **Lighthouse (desktop):** Home, /about, /partnerships all 100/100/100/100. /about CLS 0.059 (Leadership photos/Reveal); under 0.1 but worth a look. Tests 87/87.
- **Next: Stage 6** (SEO: titles vs copy.md, llms.txt, security.txt, sitemap review). Held IAAC numbers stay off.

## Stage 5b (done, pushed) — read this before the Stage 4 notes below
- **Hero is a canvas globe** (`components/hero/HeroGlobe.tsx`, land mask baked into `lib/landMask.ts`, ~2 KB, not a dependency). `IntentPaths` now lives only in Home's IAAC section. No decorative numerals anywhere (`RuleCard` replaces `NumberedCard`; `SectionNumber` deleted); numbers only in `ProcessSteps`.
- **Home has two white sections** (Why AegisZ, Principles); rest matte black. Offerings and principles are ruled spec-sheet rows. Location is "Tamil Nadu, India" (`site.ts`, Organization JSON-LD address has region + country only).
- **How to add a leader:** append `{ name, title, summary, photoAlt, photo?, linkedin? }` to `company.leadership` in `src/content/company.ts` (photo = WebP in `public/team/`; omit it for a monogram plate). `Leadership.tsx` lays out 1-4 people. Add nobody without Priyadharshan's say-so; two more are expected from him.
- **Not done:** the AI-look pass on `/about` and `/partnerships` (the pages do not exist yet), and `/products`, `/products/iaac`, `/services` got numbering removal only, not a layout rework. Lighthouse Home: perf 99 -> 100, a11y 96 -> 100 (LCP 0.3 s, CLS 0.001, TBT 60 ms).
- **Next: Stage 6 (SEO + discoverability)** after About + Partnerships: titles checked against `copy.md`, `llms.txt`, `security.txt` and sitemap review. No `llms.txt` exists yet.

## Goal
Rebuild the site to match the AegisZ Company Profile 2026. **Stage 1 (tokens +
base components), Home, the Products stage (IAAC, Cyber Sandbox, Products hub),
Stage 3.5 (home restructure, motion system, leadership, Sandbox trim) and
Stage 4 (Services) are done and pushed.** Next stage is **About + Partnerships**.

## Read these first, not the PDF
- `CLAUDE.md` — brand, copy and workflow rules.
- **`docs/copy.md` — the profile's approved copy, verbatim.** **Do not re-read
  `brand/*.pdf`.** If a claim is not in `copy.md` or `CLAUDE.md`, it has no
  support: delete it, do not invent a replacement.
- `docs/website-upgrade-plan.md` — per-page SEO titles and descriptions. Read
  only the rows for the pages you are building, **and read them critically**:
  see the decision below.

## Done in Stage 4 (this chat)
Eleven commits, one concern each.

1. **Housekeeping.** `docs/AegisZ_Company_Profile_2026.md` is gitignored.
   `/brand/*.pdf` was already on line 30. Neither has ever been committed:
   `git log --all --diff-filter=A` finds no PDF and no profile markdown in
   history, so **no history rewrite was needed**.
2. **One source for the pillars and the offerings.** Both move to
   `company.ts`, verbatim from `copy.md`; `home.ts` imports them, and its
   rendered output is unchanged. `services.ts` holds the hub copy, the three
   service pages and the moved design-services copy.
3. **`/services`** — one overview statement, then the four offerings at four
   different sizes (01 editorial block, 02 narrow and dropped down the page,
   03 under it in the right column, 04 a full-width row out to `/products`).
4. **`/services/assessment-advisory`** and **`/services/enterprise-solutions`**
   — the two thin pages (see the decision below).
5. **`/services/security-engineering`** — `/design-services`, moved. The old
   page is deleted, which retired `ClosingCta` and `CtaPair` with it.
6. **Redirects.** `/design-services` → `/services/security-engineering`, a real
   301. `/industries` now goes to `/`.
7. **Wiring.** Four routes in `sitemap.ts` (and `/design-services` out of it),
   the three service pages in `footerNav`, two new `?interest=` values,
   `src/lib/ld.tsx` for BreadcrumbList and Service JSON-LD.

## Decisions made in Stage 4
- **Four offerings, three service pages — by design.** `copy.md` has four
  offerings; the CLAUDE.md sitemap has three service pages. 01, 02 and 03 map
  one-to-one. **Offering 04, "Cybersecurity Products & Practical Platforms", is
  the products area**: it appears on the hub with its verbatim description and
  links to `/products`. No fourth service page was invented. Approved by
  Priyadharshan before the build.
- **The SEO plan's service rows claim things the profile does not.**
  `website-upgrade-plan.md` describes these pages with **VAPT, penetration
  testing, network and server security assessments, XDR, PAM, email, cloud and
  OT security, and automation and integration engineering**. None of that is in
  `copy.md`. A meta description is a published claim, so **the descriptions are
  built from `copy.md`'s offering wording instead**, and the plan's
  "VAPT & Security Assessment Services in India" title is not used either —
  that page is titled "Cybersecurity Assessment & Advisory in India". The
  plan's other three titles are verbatim. **Treat the plan the same way on the
  About and Partnerships rows: check every row against `copy.md` first.**
- **Offerings 01 and 02 have no audience section and no engagement path**, and
  the two pages are deliberately thin: a hero, the offering's one sentence, the
  four-step process from CLAUDE.md and the band. The profile gives those
  offerings one sentence and a pillar line each and nothing else.
  **Priyadharshan is supplying more copy for both later** — that copy is the
  first thing to add when it arrives.
- **Each page's hero line is the pillar it sits under**, verbatim from
  `copy.md`: pillar 01 on assessment-advisory, pillar 03 on
  enterprise-solutions (it is the one about bringing enterprise security
  technologies to the Indian market), pillar 02 on security-engineering.
- **Commercial content dropped in the move**: the "Ownership · Built on AegisZ
  technology; terms agreed per engagement" pair, the "Best for" line, and the
  word **licensing** in the last process step ("then provide licensing, updates
  and support" → "then provide updates and support"). Licensing names a
  commercial arrangement, and the no-commercial-information rule outranks
  keeping prior wording intact.
- **The CTA bands carry no body line** except on security-engineering, which
  keeps the old page's closing copy. There is no closing copy for services in
  `copy.md` and none was written; the heading is the approved `/products` one.
- **`?interest=` already existed** — the prefill, the allow-list and the
  server-side check in `validateContact`. This stage added two values,
  `assessment-advisory` and `enterprise-solutions`, and reused the existing
  `design-services` value for offering 03 rather than renaming it, so leads
  already recorded against it stay comparable. Its dropdown label still reads
  "Security design services"; renaming it to match the page was not approved.
- **`ProcessSteps` gained `layout="stack"`.** Same steps, different shape, so
  two pages that both show a process do not read as one template. `"row"` is
  the default and renders exactly as before.
- **`WordReveal` only works on a dark surface.** Its colour blend runs from
  `--color-fg` to `--color-fg-subtle`, and the reduced-motion rule pins it to
  `--color-fg`, which is white. On a white section it would be invisible. This
  stage is its first use anywhere.

## QA this stage passed
At **375 / 768 / 1440** on `/services` and all three service pages, plus `/`
and `/contact`: no horizontal overflow, exactly one `h1`, no skipped heading
level, every `aria-labelledby` resolving to a real heading, every image with
`alt`, every `target="_blank"` with `rel="noopener noreferrer"`, every link
with an accessible name, and **no text below WCAG AA contrast** (every text
run measured against its own computed background).

- **The 301 works**: `/design-services` → `/services/security-engineering`,
  status 301. `/industries` → `/`, 308.
- **Forms**, at all three widths: `?interest=` prefills the select for all
  three values; an empty submit shows five errors, focuses `name` and makes no
  network call. The API answers **503 before validating** when the form is not
  configured, so the allow-list cannot be exercised over HTTP locally — two
  tests in `scripts/forms.test.ts` cover it instead.
- `npm run build` green, `npm test` **87/87**, lint and typecheck clean.

## Lighthouse (desktop, local production server)
| | perf | a11y | best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/services` (median of 3) | **100** | **100** | 96 | 100 | 0.3 s | 0 | 20 ms |
| `/` (median of 3, warm) | **99** | 96 | 96 | 100 | 0.8 s | 0.001 | 30 ms |

Home's First Load JS is **182 kB, unchanged** by this stage — nothing here
touches what Home ships. Its first two runs after a cold server start read 93
and 97 on TBT alone; three warm runs read 99, 99, 100. **Always warm the server
before trusting a Home number.**

`/services` scores **100 on accessibility** where the rest of the site scores
96: the `target-size` finding on the header and footer nav links did not fire
on these pages. The finding itself is still open — see Left.

## Waived against hallmark, on brand grounds
Carried forward and re-confirmed: **gate 20** (no Hallmark stamp) — CLAUDE.md
says keep the AegisZ brand; **gate 67** (uppercase tracked labels) and
**gate 64** (mono labels) are CLAUDE.md's own eyebrow and terminal specs;
**gate 7b** (pure `#fff`) is `--az-white`; **gate 41** "accent-ink vs accent
1.00:1" is a false positive documented in `theme.css`.

New this stage, all dismissed with evidence: **gate 26b** "no `:active`
anywhere" — `Button.tsx` has `active:scale-[0.97]` and was not in the file list;
**gate 54** × 3 "section labelled by X with no heading element" — `SectionHeading`
and `WordReveal` each render a real `h2`, confirmed in the rendered DOM.
`hairline` was not run: it generates isometric figures, none were added, and it
is not a linter.

## /security-review found one real bug, now fixed
`src/lib/ld.tsx` had `"<"` with **one** backslash in the tag-break guard,
which TypeScript reads as the character `<` itself — so the replace swapped `<`
for `<` and escaped nothing. `layout.tsx` has had `"\\u003c"` right all along.
Not exploitable today (every field is a module constant and none contains a
`<`), but the guard exists for the day a field is not. **If you add a JSON-LD
block, use `JsonLd` from `src/lib/ld.tsx` rather than writing the script tag
again.** Nothing else was found: the two new interest values change no
validation logic, the `?interest=` links are module constants, and the
redirects take no path parameters.

## What failed / traps
- **The brand PDF is still missing from `brand/`.** It vanished mid-Stage 3.5
  and has not been put back. `brand/` holds only the two logo PNGs. You should
  not need it — `copy.md` is the source — but put a copy back (still gitignored)
  if a stage genuinely needs the deck.
- `git add a b c` where one pathspec does not match **stages nothing and still
  lets the commit run**. It bit again this stage, loudly, because `git rm` had
  already staged the deletion. Stage, then check `git status`.
- `pkill -f "next start"` does not work on Windows. Kill by port:
  `Get-NetTCPConnection -LocalPort 3100 -State Listen | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }`
- **Always restart the server after `npm run build`**, or it serves stale chunk
  names and every asset 404s.
- `npm test` fails if the dev server has clobbered `.next`: build first.
- **`permanent: true` in a Next redirect emits 308, not 301.** Use
  `statusCode: 301` where a 301 is asked for; the two cannot be combined.
- **Playwright's `fullPage` screenshots stitch**, and on these pages the footer
  paints faintly into the hero band in the stitched image. It is an artifact:
  a viewport screenshot and a DOM query both show a clean hero. Do not chase it.
- Git Bash mangles backslashes through heredocs and `-e` strings. To write an
  escape sequence into a file, build it in Python with `chr(92)` and verify with
  `repr()`, not by eye.
- `/about` and `/partnerships` still 404, so Next's prefetches of them log two
  404s in the console on **every** page. Expected until Stage 5 lands; it is the
  only console noise in the QA run.
- Lighthouse is not a project dependency. Run it with `npx --yes lighthouse@13`.

## Stage 6+7: SEO and security hardening
**Done**
- JSON-LD: Organization (`sameAs: []` until LinkedIn exists) and WebSite on every page; `scripts/seo.test.ts`
  parses every ld+json block in the built HTML and checks title <60, description <155, one h1, canonical, og tags.
  Home now has its own metadata (absolute title) and canonical.
- `public/llms.txt`, `public/.well-known/security.txt`, robots (`/api/` disallowed), manifest, text-only OG image.
- `www.aegisz.in` -> `aegisz.in` 308 in `next.config.ts`. `X-Robots-Tag: noindex, nofollow` on every response unless
  `VERCEL_ENV === "production"` (a local build is therefore noindex; build with `VERCEL_ENV=production` for Lighthouse).
- `/components-preview` is a 404 on production builds.
- Headers and CSP live in `src/lib/headers.ts`, unit-tested. **CSP keeps `script-src 'unsafe-inline'`**: the prerendered
  HTML carries inline `self.__next_f.push(...)` scripts, which a strict `'self'` policy blocks; a nonce would force every
  page to render per request. Everything else is strict. `style-src 'unsafe-inline'` is for framer-motion style
  attributes. `'unsafe-eval'` is dev-only. Expect Mozilla Observatory to mark the script-src down; do not claim an A.
  Previews will also log CSP violations from the Vercel toolbar (vercel.live): ignore.
- HSTS is `max-age=31536000; includeSubDomains` (the job's value). CLAUDE.md still says 63072000 + preload: reconcile when
  the domain is ready for the preload list.
- API: 16 KB streamed body cap (413), Turnstile **fails closed in Vercel Production** when the secret is unset, mail to a
  typed address no longer repeats the visitor's name, single-line fields drop control characters.
**Needs you**
- Vercel Production must have `TURNSTILE_SECRET_KEY` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` **before merge**, or every lead is rejected.
- Domains: make `aegisz.in` the production domain; attach `www.aegisz.in` with no apex-to-www redirect (or set it to
  "Redirect to aegisz.in, 308"). An apex-to-www redirect in the dashboard plus our rule is a loop.
- `security.txt` says `contact@aegisz.in` (as asked) but `/trust` and `/contact` show `security@aegisz.in`. Pick one.
  Its `Expires` (2027-12-05) must be renewed every year.
- `npm audit --omit=dev`: `next` (moderate) and bundled `postcss` (high) only clear with Next 16 (major). Not exploitable
  here: no edge routes, hosted on Vercel, PostCSS only sees our own CSS at build time. Plan a Next 16 upgrade.
- Rate limiting is in-memory per serverless instance (best-effort). Move to a shared store if abuse appears.
- Removed "reselling" from the Partnership Call card (not in the profile).
- Gotchas: always `rm -rf .next` before `npm run build` (a stale `.next` made builds fail twice).

## Left
About → Partnerships → SEO → security hardening → full QA.

## Next step
**About + Partnerships.**
- `/about` from `copy.md`: the overview, Vision and Mission (**verbatim, do not
  reword, "empowering" included**), the five core principles, and the two
  leaders — **Priyadharshan Vadivel and Jejo J only**; Satyajith Palliyil and
  Vadivel S stay off the site. `company.ts` already holds all of it, and Home
  already renders the vision, mission, principles and leadership: **reuse those
  sections' copy, do not restate it differently.** No Person JSON-LD exists yet
  and there is no schema plan for one.
- `/partnerships` for Dedcell Security (technical research and offensive security
  collaboration), in `company.ts` under `partners`. **Not a channel partner or a
  distributor**, and the page **must** carry: "Product availability and
  commercial arrangements are subject to individual vendor and partner
  agreements."
- Both pages: unique title and description checked against `copy.md` (see the
  decision above), one `h1`, canonical, breadcrumb JSON-LD via `src/lib/ld.tsx`,
  an entry in `sitemap.ts`, and a distinct layout and signature motion — the
  four services pages now use Stagger walks, `WordReveal`, `ScrollProgress` with
  a stacked `ProcessSteps`, and the bento, so pick something else.
- Both are already in `mainNav` and `footerNav`; building them also clears the
  404 prefetch noise.

Also outstanding, not that stage's scope: Lighthouse flags **`target-size`** on
the header and footer nav links, which is why every page but the services ones
scores 96 on accessibility. Fix it when the header and footer are next opened —
the footer grew three links this stage, so it is overdue.
