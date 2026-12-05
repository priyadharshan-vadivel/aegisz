# HANDOFF — AegisZ website rebuild

## Goal
Rebuild the site to match the AegisZ Company Profile 2026. **Stage 1 (tokens +
base components), Home, and the Products stage (IAAC, Cyber Sandbox, Products
hub) are done and pushed.** Next stage is **Services**.

## Read these first, not the PDF
- `CLAUDE.md` — brand, copy and workflow rules. **New rule, Products stage: no
  commercial information anywhere on the site, in code or in `public/`** — no
  prices, plans, tiers, trials, discounts, limits, seat counts, retention
  periods, minimum servers or "priced per server" wording. Commercial questions
  go to "Contact us".
- **`docs/copy.md` — the profile's approved copy, verbatim**, now including the
  Stage 3 additions: the IAAC page copy, the qualitative IAAC addition, the
  Cyber Sandbox copy and the products-hub brief. **Do not re-read
  `brand/*.pdf`.** If a claim is not in `copy.md` or `CLAUDE.md`, it has no
  support: delete it, do not invent a replacement.
- `docs/website-upgrade-plan.md` — per-page SEO titles and descriptions. Read
  only the rows for the pages you are building.

## Done
- **Stage 1, A–G**: the 2026 palette in `theme.css`, Plus Jakarta Sans +
  JetBrains Mono, three.js removed, theme toggle removed, base components in
  `src/components/ui/`, and `/components-preview`.
- **Home stage**: every unverified IAAC spec removed from the repo; the
  homepage, Header and Footer rebuilt against the profile.
- **Products stage, this chat:**
  - **`/products/iaac` rebuilt.** Hero (the approved intro, one demo button),
    the three-verdict terminal, the problem, "Permission isn't intent.", the
    three profile steps as a vertical rail, the six approved "what IAAC does"
    items, the guardrails, the try-a-command card, the deployment line pointing
    at Contact us, and the closing line in the CTA band.
    **Deleted with the deck:** the compliance framework marquee, the two-plane
    architecture diagram, the deployment tiers and their per-server pricing
    line, the roadmap, the PAM/EDR/SIEM comparison, the capability tiles, the
    "stolen credentials" headline, and the gated overview PDF section.
    `src/components/sections/iaac.tsx` and `VerdictTriptych.tsx` are gone.
  - **`/products/cyber-sandbox` is new.** Hero, a status strip carrying
    "Prototype available" and the status line, the intro beside the mission
    list, the Practical Readiness Scorecard as a captioned illustration, the
    four capabilities as numbered cards with "Designed for" beneath, and the
    early-access form.
  - **`/products` hub**: the two products as an index, the Sandbox row carrying
    the prototype label, closing on a light CTA band.
  - **Content**: `src/content/sandbox.ts` is new and the homepage band reads
    from it; `src/content/iaac.ts` holds only approved copy; the three terminal
    verdicts are the approved set and are shared with the homepage.
  - **Forms**: `cyber-sandbox` is a new interest in `lib/forms.ts`
    (tag "Sandbox early access").
  - Build green: 16 prerendered pages, `/products/cyber-sandbox` 170 kB First
    Load JS. `npm test` 85/85. Lint and typecheck clean.

## Left
Services → About → Partnerships → Contact → SEO → security hardening → full QA.

## Decisions made in the Products stage
- **The gated IAAC overview is off the site.** The PDF it emailed is the IAAC
  deck minus the pricing slide, so it carries every claim the rebuild removed —
  and pricing is now banned outright. `/api/lead`, `DownloadGate.tsx`,
  `download-token.ts`, `/api/download` and `scripts/make-overview-pdf.mjs` stay
  in the repo, unused, until there is a profile-aligned PDF. **Do not link the
  download back in without a new PDF.**
- **The approved addition widened two bans.** "Rules mapped to the MITRE ATT&CK
  framework" and "AI reasoning runs on your own infrastructure" are now allowed
  **qualitatively**. Counts (240+, 11+), timings, detection rates, "zero data
  egress" and "validated on a live production server" stay banned, as do the
  compliance framework names, the competitor comparison, the roadmap and the
  "value by role" content. This is recorded in `docs/copy.md` under the Stage 3
  additions.
- **"Attackers log in. They don't break in." is on `/products/iaac` only.**
- **The early-access form reuses the contact pipeline.** It posts to
  `/api/contact` with the interest fixed to `cyber-sandbox` in a hidden field,
  so `validateContact`, the honeypot, Turnstile, the rate limiter and the leads
  table are shared and the server re-validates everything. No new route, no new
  DB enum. Use the same trick for any future "request X" form.
- **The scorecard is an illustration, not data.** No numbers, no percentages,
  segmented pips only, `aria-hidden` with a visible caption that says so. If it
  ever shows real telemetry it needs real data and a different component.
- **`--ae-fg-subtle` changed.** It was zinc-500, which is 4.09:1 on black and
  3.90:1 on the surface — under AA, on every page including Home. It is now
  `#8a8a94` (5.74:1 and 5.46:1). zinc-500 still carries secondary text on light
  sections, where it passes.
- **Headings carry no trailing full stop** (the convention `home.ts` already
  set). Only verbatim approved copy keeps its punctuation.
- **Waived against hallmark, on brand grounds**: JetBrains Mono labels inside
  the scorecard panel (gate 64 — CLAUDE.md gives mono to terminal and product-UI
  visuals); `:focus-visible` / `:active` / `:disabled` missing from
  `sections/sandbox.tsx` (gates 26a, 26b — the component has no interactive
  element); the hover transform on `/products` without a `motion-reduce:`
  variant (gate 27 — `globals.css` kills every transition under
  `prefers-reduced-motion`, which sloplint cannot see at file scope).

## Commercial-information audit (run this stage)
- **No PDF, PPTX, deck or catalogue is in the repo or anywhere in git history.**
  `brand/AegisZ_Company_Profile_2026.pdf` is local-only and gitignored; the
  `private/` folder was never committed.
- Removed: "Priced per protected server. Pricing is shared on request."
  (`/products/iaac`), the Basic/Medium/Enterprise/Sovereign tiers
  (`content/iaac.ts`), `linesOfBusiness` and its "Per-server subscription or
  annual sovereign licence" row (`content/services.ts`, no call sites), and the
  "Commercial model" term on `/design-services`.
- **Still in git history** (cannot be removed without rewriting the branch):
  "per protected server" in `cf1565e` and "Per-server subscription" in
  `dee060c`. The strings are gone from every live file. Say the word if you want
  the history rewritten before `main`.
- Left in place, reported not removed: `scripts/make-overview-pdf.mjs` names a
  "Deployment & pricing" slide in a comment (dev-only, no figures), and the
  privacy notice states a retention period (a legal disclosure, not commercial
  information).

## What failed / traps
- **`pkill -f "next start"` does not kill the server on Windows.** Kill by port:
  `Get-NetTCPConnection -LocalPort 3100 -State Listen | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }`
- **`npm test` fails if the dev server has clobbered `.next`.** `no-todo.test.ts`
  reads the prerendered HTML, so run `npm run build` before `npm test`.
- A QA script that lives outside the project cannot resolve `playwright`. Keep
  it in the project root and delete it before committing.
- Full-page Playwright screenshots stitch, so a fixed or late section can appear
  ghosted at the top. Check with a viewport screenshot before chasing it.
- `whileInView` never fires in a full-page capture: scroll the page through in
  steps first.

## QA the Products stage passed
At 375 / 768 / 1440 on all three pages: stylesheet applied, no horizontal
overflow, one `h1` and no skipped heading level, no ghost numeral touching a
heading, every image with `alt`, every `target="_blank"` with
`rel="noopener noreferrer"`, every link with an accessible name, no console
errors, and **no text below WCAG AA contrast** (decorative `aria-hidden` text
exempt).

The early-access form at all three widths: every control labelled, an empty
submit shows five field errors and focuses the first bad field without a network
call, a free-mail address is refused client-side, and a valid submission POSTs
to `/api/contact` and renders the error path (locally there are no Resend keys,
so the route answers 503 before validating — server-side validation itself is
covered by `scripts/forms.test.ts`, including the new interest).

## Next step
**Services.** Build `/services` plus `/services/assessment-advisory`,
`/services/enterprise-solutions` and `/services/security-engineering` from the
four core offerings in `docs/copy.md`, and 301 `/design-services` →
`/services/security-engineering` in `next.config.ts`. `/design-services` still
has old copy and still uses `ClosingCta` from `sections/home.tsx`; deleting that
page is what finally retires `ClosingCta` (its only other call sites are gone).
`/partnerships` and `/about` still 404 on the preview, so the Header, Footer and
homepage links to them fail until their stages land.
