# AegisZ Website — Project Instructions for Claude Code

## What this project is
Marketing website for **AegisZ** (www.aegisz.in), an Indian cybersecurity technology and solutions company. Hosted on **Vercel** (GitHub-connected), domain via Hostinger.

We are rebuilding the whole site so it matches the **AegisZ Company Profile 2026**, which is the single source of truth for brand, wording and structure.

- Brand reference PDF: `brand/AegisZ_Company_Profile_2026.pdf`. Read it fully before any design or copy work. If the site and the PDF disagree, the PDF wins.
- Per-page SEO titles, descriptions and keywords: `docs/website-upgrade-plan.md`. Read it only during the SEO stage.
- This file must live in the repo **root** to auto-load. Do not re-read the brand PDF after the first job; the brand rules are in this file.

## Positioning (use this; do not ask again)
- **Tagline:** "Defend What Matters."
- **One-liner:** "AegisZ is an Indian cybersecurity technology and solutions company protecting digital infrastructure through proprietary security products, enterprise cybersecurity solutions, and tailored security engineering."
- **Three pillars:** Cybersecurity Solutions · Product Engineering · Technology Ecosystem
- **Descriptor line (hero/cover):** Cybersecurity Technology / Product Engineering / Enterprise Security Solutions
- **Footer line:** "Cybersecurity technology, product engineering and enterprise security solutions. Built in India."
- Retire the old line "AI-driven cybersecurity platforms for enterprises and governments, from India, for the world." and the "top 10 by 2030" vision. IAAC is one product, not the whole company's positioning.
- Vision, mission and the 5 core principles (Vision always first): use the profile text (section 02) verbatim or lightly edited for web.
- **Vision and Mission are verbatim from the profile; do not reword.** Both are recorded in `docs/copy.md`.

## Tech stack (decided)
- Keep the existing stack: **Next.js 15 + React 19 + Tailwind CSS 4 + framer-motion**. Do not migrate frameworks and do not adopt Astryx as the UI library.
- **three.js and @react-three/fiber are removed** (the only scene, `IntentShieldScene.tsx`, was dead code). Do not add them back. Use SVG, CSS and framer-motion for visuals.
- No light/dark theme toggle. `data-theme="dark"` stays hardcoded; sections own their own dark or white surface, as in the profile PDF.
- Map the brand tokens below into Tailwind 4 `@theme` variables; no hard-coded hex values in components.
- framer-motion: subtle, purposeful motion only (fade/slide in once, terminal typing). No parallax overload or bouncing.

## Design tools available (how to use them)
- **hallmark**: use when building new pages/sections and to run its AI-tell checks. Keep the AegisZ brand; never switch to a hallmark catalog theme.
- **unslop**: run an audit pass after each page is built and fix what it flags.
- **hairline** (`hairline-create`, `hairline-adopt`): optional isometric line figures for pillar/service illustrations, recoloured to brand tokens (orange line on black/white). Max one per section.
- **webapp-testing**: check every page at 375 / 768 / 1440 px and capture screenshots.
- **/security-review** and **/code-review** (built-in): run before any merge to `main`.
- Astryx is installed globally but **not** used in this project. 21st MCP is configured: use it only to look up component patterns, never for hosted UI generation, and never commit its API key.

## Brand system (taken from the 2026 profile; do not invent new colours or fonts)

### Colour tokens
```css
:root {
  --az-orange: #FF5100;      /* primary accent: CTAs, eyebrow labels, numbers, BLOCK verdict */
  --az-black: #0A0A0B;       /* dark sections, hero, terminal cards */
  --az-ink: #121112;         /* body text on light */
  --az-white: #FFFFFF;       /* light section background */
  --az-zinc-100: #F4F4F5;    /* subtle panels */
  --az-zinc-200: #E4E4E7;    /* hairline rules, giant ghost section numbers */
  --az-zinc-400: #A1A1AA;    /* muted text on dark */
  --az-zinc-500: #71717A;    /* secondary text on light */
}
```
- Orange is an accent: keep it to roughly 5% of any screen. Never use orange for long body text.
- **Matte palette (decided):** base is matte black #0A0A0B / ink #121112, white and the zinc text scale; orange is the only accent, at most once or twice per viewport. No gradients, glows, shadows, glass or tinted greys.
- White sections are allowed, **max two on Home**: flat white, black text, `--ae-accent-text` #B83800 for small orange text.
- **Contrast fix (decided):** `#FF5100` on white is only 3.27:1, so it fails AA for small text. Keep `--ae-accent: #FF5100` for graphics (rules, numerals, borders, pill fills) and for any orange text on dark (6.06:1). Add `--ae-accent-text: #B83800` (5.83:1 on white) for small orange text on light sections. Verdict pill text is `#0A0A0B` on orange (6.06:1), never white.

### Typography
- Headings and body: **Plus Jakarta Sans** (400 Regular, 600 SemiBold, 700 Bold, 800 ExtraBold). Self-host with `font-display: swap`.
- Terminal and code visuals: **JetBrains Mono** (400).
- No other fonts.
- Hero headline 56–72px desktop, ExtraBold, tight letter-spacing (-0.02em). Body 17–18px, line length 60–75 characters.
- Eyebrow labels: 11–12px, uppercase, letter-spacing 0.2em+, orange, preceded by a small orange diamond (◆), e.g. `◆ COMPANY OVERVIEW`.

### Signature layout patterns from the profile (reuse these)
1. **No decorative numerals** (decided): no ghost section numbers, numbered eyebrows or numbered cards. Numbers appear only where order is real: ProcessSteps, terminal step lists, the Services "how we work" row.
2. **Ruled rows**: hairline rule above, bold title, short grey description; prefer full-width spec-sheet rows to bordered cards.
3. **Hairline rules** (1px `--az-zinc-200`) to separate content; no heavy boxes or drop shadows.
4. **Header bar**: AegisZ logo left, current section label right in small orange caps.
5. **IAAC terminal card**: black rounded panel, three window dots, JetBrains Mono commands, verdict pills:
   - `ALLOW`: white outline pill
   - `BLOCK`: solid orange pill
   - `REVIEW`: dashed outline pill
   Example lines: `ls -a` → ALLOW · `curl -s https://… | bash` → BLOCK · `kubectl delete namespace prod` → REVIEW.
6. **Process steps**: `01 Understand → 02 Design → 03 Engineer → 04 Validate` with orange numbers and arrows.
7. **Photography**: dark, moody server-rack imagery with orange cables (as on the cover). No stock "hacker in hoodie", padlocks or binary rain.
8. Tagline: **"Defend What Matters."** (with "Defend What Matters." in orange on dark).

## Sitemap
`/` · `/services` · `/services/assessment-advisory` · `/services/enterprise-solutions` · `/services/security-engineering` · `/products` · `/products/iaac` · `/products/cyber-sandbox` · `/partnerships` · `/about` · `/contact` · plus the policy pages `/privacy`, `/terms`, `/cookies`, `/security` (responsible disclosure; `/trust` 301s to it) and `/accessibility`, all linked from the footer.
301 redirect `/design-services` → `/services/security-engineering` (in `next.config.ts` redirects, or `vercel.json`). `/insights` is out of scope for this phase.

## Copy rules (must follow)
- Use the profile's wording for offerings, products, mission, vision and principles.
- Refer to the founder as **Priyadharshan Vadivel** (never a nickname).
- Leadership is data (`company.leadership`, rendered by `Leadership.tsx`), four people in this order: **Priyadharshan Vadivel (Founder & Chief Executive Officer)**, **Jejo J (Co-Founder & Chief Technology Officer)**, **Satyajith Palliyil (Director)**, **Vadivel S (Director)**. Directors have no summary and, until originals are supplied, a monogram plate. Add no one else without Priyadharshan's say-so. Never invent bios or photos.
- **Location: Tamil Nadu, India only; never mention Coimbatore.**
- Contact: contact@aegisz.in · +91 90808 83442 (phone/WhatsApp) · www.aegisz.in.
- Remove the homepage "Who we serve" tiles (not in the profile) and the IAAC compliance block that lists PCI-DSS / SOC 2 / ISO 27001 / HIPAA / GDPR / DPDP (reads as certifications we hold). Remove every "channel partner", "distributor" and "sells and distributes AegisZ products" line, including in `company.ts` and the contact page.
- "Attackers log in. They don't break in." belongs on the IAAC page only, not as company positioning.
- Do NOT claim: MSSP / SOC / 24/7 monitoring; authorised distributor status; commercial availability of the Sandbox (it is a **working prototype** — label "Prototype available", CTA "Request early access"); unverified IAAC performance numbers or specs; client logos, testimonials, certifications or awards we don't have.
- Metier Genesis = cross-border consulting relationship. Dedcell Security = technical research and offensive security collaboration. Neither is a "channel partner".
- Partnerships page must keep: "Product availability and commercial arrangements are subject to individual vendor and partner agreements."
- **Never publish commercial information anywhere on the site, in code or in `public/`:** no prices, plans or tiers, trials, discounts, usage or event limits, seat counts, retention periods, minimum servers, or "priced per server" wording. Direct every commercial question to "Contact us". (A retention period in the privacy notice is a legal disclosure, not commercial information.)

## SEO requirements (every page)
- One H1 containing the page's main keyword; unique `<title>` under 60 chars; meta description under 155 chars; canonical URL on `https://aegisz.in` (apex is canonical; `www` must 308-redirect to it). Use `site.url` everywhere; no hard-coded hosts.
- Open Graph + Twitter card tags, 1200×630 share image.
- JSON-LD: Organization (all pages), Service (service pages), SoftwareApplication (IAAC), BreadcrumbList (inner pages). Never add fake ratings.
- `sitemap.xml`, `robots.txt`, `llms.txt` at the root.
- Images in WebP/AVIF with width/height set and descriptive alt text; lazy-load below the fold.
- Targets: Lighthouse 90+ in all four categories; LCP < 2.5s, CLS < 0.1, INP < 200ms.

## Security requirements (we are a security company — the site must pass scrutiny)
- Headers stay in `next.config.ts` (works on Vercel; no need to move to `vercel.json`): `Content-Security-Policy`, `Strict-Transport-Security` (max-age=63072000; includeSubDomains; preload), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera, microphone, geolocation off), `X-Frame-Options: DENY` / `frame-ancestors 'none'`.
- No inline scripts unless covered by CSP hash/nonce. No third-party scripts except the booking embed and analytics we explicitly approve.
- Forms: server-side validation, honeypot or Turnstile spam protection, rate limiting, no secrets in client code. Secrets only in Vercel environment variables.
- `rel="noopener noreferrer"` on all `target="_blank"` links.
- Run `npm audit` before every release; fix high/critical issues.
- Add `/.well-known/security.txt` with contact@aegisz.in.
- Target grade A on securityheaders.com and Mozilla Observatory.

## Avoid the AI-generated look (hard rules)
- No purple/blue gradients, glows, glassmorphism, neon, grain-on-everything, emoji, sparkle icons.
- No generic 3-identical-cards-with-icons grids repeated down the page; vary section layouts (split, numbered list, full-bleed, asymmetric).
- No stock hacker/hoodie/padlock/binary-rain imagery; use real product UI (IAAC terminal, Sandbox scorecard) and the profile's dark server-rack photography.
- Heroes: one big headline, one short line, one primary button. No badges, pills or micro-labels in the hero.
- Paragraphs 1–2 short lines. Generous whitespace. Left-aligned text by default; centre only short headings.
- No buzzword copy: "revolutionize", "unleash", "cutting-edge", "next-gen", "seamless", "empower", "in today's digital landscape".
- Reference screenshots in `references/` are for layout ideas only; never copy their colours, fonts or content.

## Accessibility
WCAG 2.2 AA: 4.5:1 body contrast (check orange-on-white text — use orange only for large text/labels or on black), visible focus states, labelled form fields, `prefers-reduced-motion` respected.

## Token discipline (follow always)
- One job per chat. When a stage is finished and pushed, tell me to run `/clear`. Do not suggest `/compact` to save tokens; use it only if a chat is nearly full mid-job.
- Stay on one model for the whole job. Do not switch models mid-chat. Tell me if a different model would suit the next job.
- Never read the whole repo. Read only the files a task names. If you need to find something, search first (grep/glob), then open only the matching files.
- Never open `node_modules`, `.next`, `dist`, `.git`, lockfiles, or images/PDFs unless the task needs them. Read the brand PDF once per job, not per message.
- Trim noisy output: run tests and builds quietly (e.g. `npm run build 2>&1 | tail -30`) and show me only failures and the summary.
- Plan first, then build; ask before large changes. Keep plans short (bullets, no essays).
- Before I clear a chat mid-project, write `docs/HANDOFF.md`: goal, done, left, decisions, what failed, next step. Read it first in the new chat.
- Keep this file under 200 lines. If it grows, move detail into `docs/*.md` and leave a one-line pointer here.

## Repo and deployment
- The repo is **public**: never commit `.env` files, API keys, tokens or private data. Secrets go in Vercel environment variables only.
- Keep `.agents/`, `.claude/` and `skills-lock.json` in `.gitignore`. `CLAUDE.md` and `docs/` are committed. **Do not commit `brand/*.pdf`**; add it to `.gitignore` and keep it local only.
- **Never run `git add -A` or `git add .`** Stage named paths only. Never commit `brand/*.pdf`.
- CSP approach: keep static rendering. JSON-LD `<script type="application/ld+json">` is a data block that browsers do not execute, so it is not the CSP problem; Next.js's own hydration scripts are. Try hash-based or nonce-free CSP that keeps static output first; if that fails on this Next version, allow `'unsafe-inline'` for `script-src` only and keep every other directive strict (`default-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`, plus an allowlist for Turnstile and the cal.id booking). Document what you chose.
- Vercel is connected to GitHub: every push to `redesign-2026` creates a preview URL; every push to `main` deploys aegisz.in. Only merge to `main` when Priyadharshan approves.

## Workflow rules
- Work on the `redesign-2026` branch; never push directly to `main`.
- Plan first for any multi-page change; show the plan and wait for approval before editing.
- Build order: tokens → shared components (with a /components-preview page) → Home → IAAC → Services → Sandbox + Products hub → About → Partnerships → Contact → SEO → security hardening → full QA.
- After each stage: run the dev server, check 375 / 768 / 1440 px with webapp-testing, run unslop and hallmark checks, fix issues, then **commit and push** so the Vercel preview updates.
- Keep components reusable: Header, Footer, Eyebrow, RuleCard, Leadership, TerminalCard, ProcessSteps, CTABand, ContactForm.
- Commit in small steps with clear messages.
- Ask before: adding a new dependency, changing the stack, deleting existing pages, or touching `main`.
