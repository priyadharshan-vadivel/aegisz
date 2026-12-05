# HANDOFF — AegisZ website rebuild

## Goal
Rebuild the site to match the AegisZ Company Profile 2026. **Stage 1 (tokens +
base components) and the Home stage are done and pushed.** Next stage is
**IAAC and the Products pages**.

## Read these first, not the PDF
- `CLAUDE.md` — brand, copy and workflow rules.
- **`docs/copy.md` — the profile's approved copy, verbatim.** New this stage.
  Pillars, the four offerings, IAAC, the Sandbox, the five principles,
  leadership and contact. **Do not re-read `brand/*.pdf`.** If a claim is not in
  `copy.md` or `CLAUDE.md`, it has no profile support: delete it, do not invent
  a replacement.
- `docs/website-upgrade-plan.md` — per-page SEO titles and descriptions. SEO
  stage only.

## Done
- **Stage 1, A–G** (pushed earlier): the 2026 palette in `theme.css`, Plus
  Jakarta Sans + JetBrains Mono via `next/font/google`, three.js removed, theme
  toggle removed, grain/glow/shine stripped, base components in
  `src/components/ui/`, and `/components-preview`.
- **Home stage, this chat:**
  - **Every unverified IAAC spec is gone from the repo.** Rule counts ("240+"),
    MITRE ATT&CK mappings and tactic counts, on-box / customer-server AI
    reasoning, and the sub-second timing claim. They were in six places:
    `TerminalCard`'s disclaimer, `simulator.ts`'s header comment,
    `iaac.summary`, `iaac.steps`, `architecture.enforcement`, three capability
    tiles, the IAAC page's meta description and the step-2 visual. Deleted, not
    reworded. `iaac.steps` is now the profile's "How IAAC works" verbatim, so
    the homepage and the IAAC page share one approved wording.
  - **Homepage rebuilt**: hero (dark) · overview + three pillars (white) · four
    offerings as linked NumberedCards (dark) · IAAC terminal split + the 3-step
    row (white) · Sandbox band (dark) · five principles (white) · leadership
    (dark) · CTABand (white). No two sections share a shape.
  - **Header**: nav is Services, Products, Partnerships, About, Contact plus the
    demo button. Opaque once scrolled.
  - **Footer**: the profile's line, contact@aegisz.in, +91 90808 83442, the new
    sitemap, Trust / Privacy / Terms in the bottom bar.
  - **The retired positioning line is gone from the whole repo**, including the
    `<title>` default, the OG image and `company.overview`.
- Build green: 13 prerendered pages, `/` 178 kB First Load JS. `npm test` 84/84.
  Lint and typecheck clean.

## Left
IAAC → Services → Sandbox + Products hub → About → Partnerships → Contact → SEO
→ security hardening → full QA.

## Decisions made in the Home stage
- **Ghost numerals only where the heading row is empty.** `SectionHeading` used
  to anchor the numeral and the text to the same `max-w-4xl` box, so a long
  heading ran under it; the numeral now anchors to the full content width. It
  also showed from `md`, but 768px has no room for both, so it shows from `lg`.
  Two-column sections (Overview, IAAC) drop it rather than paint it over their
  right-hand column.
- **Four leaders, two placeholders.** `company.leadership` is the profile's
  four in profile order. Satyajith Palliyil and Vadivel S show initials and no
  LinkedIn link. `photo` and `linkedin` are both nullable now. **Do not invent
  a LinkedIn URL for either.**
- **One label voice.** `text-label` bakes in 0.2em tracking and weight 600, so
  it is the Eyebrow's voice. Sub-headings use the body face in sentence case.
  This closes the stage-1 `.label` item for the Header, Footer and homepage;
  `.label` in `globals.css` still has call sites on the pages not yet rebuilt.
- **The IAAC card moved out of `sections/home.tsx` into `/products`**, its only
  call site, when `home.ts` stopped carrying its copy. `/products` is a
  placeholder until the Products stage.
- **Waived against hallmark, on brand grounds**: `VerdictPill`'s uppercase 11px
  at 0.12em is the profile's ALLOW / BLOCK / REVIEW pill set. `Badge.tsx`
  raises the same pattern and belongs to a later stage.
- **`CTABand` is used for the homepage's closing band.** `ClosingCta` in
  `sections/home.tsx` survives only for the pages not yet rebuilt — delete it
  when none are left.

## What failed
- **`pkill -f "next start"` does not kill the server on Windows.** A stale
  `next start` survived it and kept serving HTML that pointed at a CSS hash the
  new build had replaced, so the whole page rendered unstyled — the same trap
  stage 1 hit. Kill it by port instead:
  `Get-NetTCPConnection -LocalPort 3100 -State Listen | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }`
- The QA script now **asserts the stylesheet applied** (body background is
  `rgb(10, 10, 11)` and the font family is Plus Jakarta Sans) before it
  screenshots, and **fails loudly** otherwise. Keep that gate.
- Full-page Playwright screenshots do not fire `whileInView`, so every
  `Reveal`-wrapped block captured blank and looked like a bug. Scroll the page
  through in steps before capturing.

## QA the Home stage passed
At 375 / 768 / 1440: stylesheet applied, no horizontal overflow, no ghost
numeral touching a heading, one `h1`, headings in order, every `target="_blank"`
carries `rel="noopener noreferrer"`, every image has `alt`, and no text fails
WCAG AA contrast. Tabbing the whole page shows the orange focus ring on every
focusable element.

Reusable scripts (scratchpad, not committed): the sweep and the contrast audit.
Worth re-writing per stage rather than restoring.

## Known, inherited by the next stage
- `/services`, `/partnerships`, `/about` and `/products/cyber-sandbox` are
  linked from the Header, Footer and homepage and **404 on the preview** until
  their stages land. `next/link` prefetches them, so the console shows 404s on
  `/`. Expected.
- **`/products/iaac` has not been rebuilt**, only de-claimed. Its
  `architecture`, `capabilities`, `compliance`, `deployment` tiers and
  `roadmap` still come from the IAAC deck, not the profile. `compliance` lists
  PCI-DSS / SOC 2 / ISO 27001 / HIPAA / GDPR / DPDP, which CLAUDE.md says to
  remove because it reads as certifications we hold. **That is the next
  stage's first job.**
- `company.overview`, `company.vision` and `company.mission` have no call
  sites. `vision` still carries the retired "top 10 by 2030" claim. The About
  stage rebuilds them from `docs/copy.md`.
- `ArrowLink` in `Button.tsx` still has no call sites.
- `VerdictTriptych` still does a 3D `rotateX` flip-in — worth revisiting on the
  IAAC stage.
- `/design-services` still exists and still has the old copy. The sitemap wants
  it 301'd to `/services/security-engineering`; the Services stage owns that.

## Next step
**IAAC and Products.** Rebuild `/products/iaac` and `/products` against
`docs/copy.md`, starting by deleting the compliance block and every remaining
deck-sourced claim. The only approved description of IAAC is:
"IAAC evaluates the intent of administrative commands in Linux environments
before execution."
