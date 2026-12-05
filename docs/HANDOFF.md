# HANDOFF — AegisZ website rebuild

## Goal
Rebuild the site to match the AegisZ Company Profile 2026. Next stage is **stage 1: design tokens + base components**.

## Done
- **Housekeeping:** `CLAUDE.md` moved to the repo root (auto-loads); SEO plan at `docs/website-upgrade-plan.md`; `/brand/*.pdf` gitignored and verified untracked. Commit `0685e37`.
- **Claims hotfix merged to `main` and pushed** (`ab38793` + `15f2c37`, fast-forward). All "channel partner" / "distributor" / "sells and distributes" wording removed from `company.ts` and `contact/page.tsx`, replaced with the profile's framing: Metier Genesis = cross-border consulting and digital transformation relationship supporting international business engagements; Dedcell Security = technical research and offensive security collaboration supporting security assessment and technical validation. The `channel` variable is now `metier`.
- `main` merged back into `redesign-2026`; `.gitignore` carries one copy of each line.
- Build green on `main`: 11 prerendered pages, `/` 160 kB, `/products/iaac` 190 kB First Load JS.

## Left
Stage 1, then the rest of the build order in CLAUDE.md: Home → IAAC → Services → Sandbox + Products hub → About → Partnerships → Contact → SEO → security hardening → full QA.

## Approved stage-1 plan
- **A. Tokens (`theme.css`).** `--ae-accent` → `#FF5100`. Add `--ae-accent-text: #B83800` (5.83:1 on white) for small orange text on light sections only. `--ae-bg` → `#0A0A0B`. Add `--ae-ink: #121112` + zinc ramp `#F4F4F5/#E4E4E7/#A1A1AA/#71717A`. BLOCK pill = solid orange with `#0A0A0B` text (6.06:1), never white. Type: display cap 7.5rem → 4.5rem, heading weight 600 → 800, tracking -0.045em → -0.02em, body 17–18px. Delete `--ae-glow-alpha`, `--ae-grain-opacity`, accent-glow `--ae-shadow-lit`. Extend the existing `@theme inline` block (`--color-accent-text`, `--color-ink`, `--color-zinc-*`) — values only, structure is already correct.
- **B. Fonts.** Geist/Geist_Mono → Plus Jakarta Sans (400/600/700/800) + JetBrains Mono (400). `next/font/google` self-hosts at build time, so this satisfies the brief and keeps `fonts.gstatic.com` out of the CSP.
- **C. Delete three.js.** `IntentShieldScene.tsx` is the only importer of `three`/`@react-three/fiber` and nothing imports it; `ShieldPoster` (used by `/` and `/products`) imports only `@/lib/cn`. Delete the file; remove `@react-three/fiber`, `three` **and `@types/three`** from `package.json`. **Decision: leave the `src/components/three/` folder name as is.**
- **D. Delete the theme toggle.** Remove `ThemeProvider.tsx` and `ThemeToggle.tsx`; unwrap `layout.tsx:58,71`; drop `Header.tsx:11,65`. `data-theme="dark"` stays hardcoded; sections own their own surface. **Decision: also remove the now-orphaned `next-themes` dependency.**
- **E. Strip the AI-look layers.** Remove from `globals.css`: `body::after` film grain, `.glow`, `.glow::before/::after`, `.shine`, `.card-glow`. Clean the 9 call sites — `not-found.tsx:14`, `products/iaac/page.tsx:177,194`, `BookingCards.tsx:18`, `BreakItTerminal.tsx:43`, `home.tsx:162,202,246`, `iaac.tsx:20`, `Terminal.tsx:141`. Delete `CardGlowTracker` and its `layout.tsx:8,70` mount. Keep `:focus-visible`, the `prefers-reduced-motion` block and `--ae-header-h` scroll-margin.
- **F. Base components.** New: `Eyebrow` (◆ + number + caps), `SectionNumber` (ghost zinc-200, `aria-hidden`), `NumberedCard`, `VerdictPill`, `ProcessSteps`, `CTABand`. `TerminalCard` merges `Terminal.tsx` + `BreakItTerminal.tsx`. Point `Section.tsx`'s `SectionHeading` at the new `Eyebrow`/`SectionNumber`.
- **G. `/components-preview`.** Every component shown in both light and dark section context.
- **H. Out of scope.** `site.url` is already `https://aegisz.in`, so canonical needs no change now — its consumers, the `www` 308 and `security.txt` go in the SEO stage. `/insights` skipped. Header/Footer restyle deferred to the Home stage (their nav needs `/services/*` and `/partnerships`). CSP and page content are later stages.
- **I. Verify + ship.** `npm run build 2>&1 | tail -30`; webapp-testing `/components-preview` at 375/768/1440; unslop + hallmark, fix what they flag; small commits; push `redesign-2026`.

## Decisions
Apex `https://aegisz.in` is canonical (`www` 308s to it). No theme toggle. No three.js, ever again. `--ae-accent-text: #B83800` resolves the orange-on-white AA failure. `/insights` out of scope. Never `git add -A`.

## What failed
Nothing. One `git add -A` was correctly blocked on `hotfix-claims`, which at that point branched from a `main` with no `.gitignore` protection — hence the new CLAUDE.md rule.

## Stage-1 read-only file list
`CLAUDE.md` · `src/styles/theme.css` · `src/styles/fonts.ts` · `src/app/globals.css` · `src/app/layout.tsx` · `src/components/ui/Section.tsx` · `src/components/layout/Header.tsx` · `src/components/sections/Terminal.tsx` · `src/components/sections/BreakItTerminal.tsx` · `src/components/sections/VerdictTriptych.tsx` · `package.json` · the 9 glow call sites in E.

## Next step
Start stage 1 at **A (tokens)**. Do not re-read the brand PDF — the brand rules are in `CLAUDE.md`.
