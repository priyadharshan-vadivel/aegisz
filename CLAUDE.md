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
- Map the tokens below into Tailwind 4 `@theme` variables; no hard-coded hex values in components.
- framer-motion: restrained, smooth motion only. No parallax overload or bouncing.

## Design tools available (how to use them)
- **hallmark**: use when building new pages/sections and to run its AI-tell checks. Keep the AegisZ brand; never switch to a hallmark catalog theme.
- **unslop**: run an audit pass after each page is built and fix what it flags.
- **hairline** (`hairline-create`, `hairline-adopt`): optional isometric line figures for pillar/service illustrations, recoloured to brand tokens (blue line on the base or light surface). Max one per section.
- **webapp-testing**: check every page at 375 / 768 / 1440 px and capture screenshots.
- **/security-review** and **/code-review** (built-in): run before any merge to `main`.
- Astryx is installed globally but **not** used in this project. 21st MCP is configured: use it only to look up component patterns, never for hosted UI generation, and never commit its API key.

## Design system (Redesign Phase 1, replaces the profile's black/white/orange look)
Reference: apple.com. Minimal, very generous space, huge confident type, one idea per screen, calm with energy. Home is done; other pages follow in Phase 2.

- **Palette** (tokens in `src/styles/theme.css`, no hex in components): base `#05070A`, deep ocean `#0B2A5B` (panels only), ocean blue `#2F6BD8` (buttons, focus; links use `#6C9CF0` on dark and `#2761CC` on light for AA), earth green `#6E9A4F`, sand `#D9C99A` (rare, dark only), light `#F5F5F7` with text `#1D1D1F`, secondary `#6E6E73`.
- **Orange `#FF5100` appears ONLY inside the AegisZ logo** (`--ae-logo`).
- **Type:** Plus Jakarta Sans (JetBrains Mono for terminal visuals only). Hero 44px mobile to 96px desktop, tight tracking. Short lines, few words.
- **Layout:** no card grids, no eyebrow + heading + 3 cards, no decorative icons or numerals (numbers only on a real sequence), no uppercase tracked labels, no ◆.
- **Motion:** Apple-style fade/slide reveals and scroll-linked scale; transform/opacity only; reduced motion respected; no CLS.
- **Hero:** real-colour dotted globe (`HeroGlobe`, texture `lib/earthTexture.ts`), "Defend What Matters.", one "Explore" button.
- IAAC terminal verdict pills (ALLOW outline, BLOCK solid, REVIEW dashed) stay on `/products/iaac`.
- **No repetition:** each piece of content appears in one place. IAAC and Sandbox live on `/products` only; offering descriptions and "How we work" live on Home, and `/services` links there.
- **How we work** is five steps (Understand, Design, Engineer, Validate, Deploy; wording in `docs/copy.md`), on Home only, the site's one numbered sequence.
- **Booking:** the four Cal ID events in `src/content/booking.ts` (Enterprise Security Solutions, Custom Security Design, Partnership Call, IAAC Product Demo) drive both the Connect dialog and the `/contact` "Book a call" block; each opens in a new tab.

## Sitemap
`/` · `/services` · `/services/assessment-advisory` · `/services/consulting` · `/services/enterprise-solutions` · `/services/security-engineering` · `/products` · `/products/iaac` · `/products/cyber-sandbox` · `/partnerships` · `/contact` · plus the policy pages `/privacy`, `/terms`, `/cookies`, `/security` (responsible disclosure; `/trust` 301s to it) and `/accessibility`, all linked from the footer.
301 redirects: `/about` → `/`, and `/design-services` → `/services/security-engineering` (in `next.config.ts` redirects, or `vercel.json`). `/insights` is out of scope for this phase.

## Copy rules (must follow)
- Use the profile's wording for offerings, products, mission, vision and principles.
- Refer to the founder as **Priyadharshan Vadivel** (never a nickname).
- Team is data (`company.leadership`, `Leadership.tsx`): **name and designation only** (no bios, no LinkedIn), in this order: **Priyadharshan Vadivel (Founder & Chief Executive Officer)**, **Satyajith Palliyil (Director)**, **Vadivel S (Director)**, **Jejo J (Co-Founder)**, **Anush Satyajit (Cybersecurity Lead)**, **Lloyd Lewis (Cybersecurity Lead)**, **Naresh Kumar B (Consultant)**. Naresh uses a placeholder avatar (Priyadharshan's choice); the initials tile in `Leadership.tsx` still renders for any leader without a photo. Add no one without Priyadharshan's say-so. Portraits are cut out onto the same light plate.
- **Location: Tamil Nadu, India only; never mention Coimbatore.**
- Contact: contact@aegisz.in · +91 79049 47207 (phone/WhatsApp) · www.aegisz.in.
- Remove the homepage "Who we serve" tiles (not in the profile) and the IAAC compliance block that lists PCI-DSS / SOC 2 / ISO 27001 / HIPAA / GDPR / DPDP (reads as certifications we hold). Remove every "channel partner", "distributor" and "sells and distributes AegisZ products" line, including in `company.ts` and the contact page.
- "Attackers log in. They don't break in." belongs on the IAAC page only, not as company positioning.
- Do NOT claim: MSSP / SOC / 24/7 monitoring; authorised distributor status; commercial availability of the Sandbox (it is a **working prototype** — label "Prototype available", CTA "Request early access"); unverified IAAC performance numbers or specs; client logos, testimonials, certifications or awards we don't have.
- Dedcell Security = technical research and offensive security collaboration, the only partner listed. Not a "channel partner".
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
