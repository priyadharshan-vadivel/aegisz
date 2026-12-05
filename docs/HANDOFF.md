# HANDOFF — AegisZ website rebuild

## Goal
Rebuild the site to match the AegisZ Company Profile 2026. **Stage 1 (design tokens + base components) is done and pushed.** Next stage is **Home**.

## Done
- **Housekeeping + claims hotfix** (earlier stages): `CLAUDE.md` at the repo root, SEO plan at `docs/website-upgrade-plan.md`, `/brand/*.pdf` gitignored, all "channel partner" / "distributor" wording removed.
- **Stage 1, sections A–G, all pushed to `redesign-2026`:**
  - **A. Tokens.** `theme.css` is the 2026 palette: `--ae-accent` #FF5100, `--ae-accent-text` #B83800, `--ae-black` #0A0A0B, `--ae-ink` #121112, zinc ramp F4F4F5/E4E4E7/A1A1AA/71717A. Dark surface steps and borders are `color-mix` of brand zinc over brand black, so no new hues. Display capped at 72px, headings 800, tracking -0.02em, eyebrow tracking 0.2em. Glow/grain/shadow-lit tokens gone.
  - **B. Fonts.** Plus Jakarta Sans + JetBrains Mono via `next/font/google` (self-hosted at build, so no `fonts.gstatic.com` in the CSP). Both load as variable fonts.
  - **C. three.js removed.** `IntentShieldScene.tsx` deleted; `three`, `@react-three/fiber`, `@types/three` uninstalled. `src/components/three/` keeps its name and holds `ShieldPoster`.
  - **D. Theme toggle removed.** `ThemeProvider`/`ThemeToggle` deleted, `next-themes` uninstalled, `data-theme="dark"` hardcoded.
  - **E. AI-look layers stripped.** Grain, `.glow`, `.shine`, `.card-glow`, `CardGlowTracker` and every call site gone.
  - **F. Base components** in `src/components/ui/`: `Eyebrow`, `SectionNumber`, `NumberedCard`, `VerdictPill`, `ProcessSteps`, `CTABand`, `TerminalCard`, plus `tone.ts`. `SectionHeading` now takes `number` and `surface`.
  - **G. `/components-preview`** shows every primitive on a dark and a white section, plus type scale and palette. noindex + disallowed in `robots.txt`.
- **Audits run and applied:** unslop and hallmark (`sloplint`). Fixes and waivers are in the commit messages.
- Build green: 12 prerendered pages, `/` 160 kB, `/products/iaac` 191 kB First Load JS. `npm test` 84/84. Lint and typecheck clean.

## Left
Home → IAAC → Services → Sandbox + Products hub → About → Partnerships → Contact → SEO → security hardening → full QA.

## Decisions made in stage 1 (beyond the approved plan)
- **Deleted the dead `[data-theme="light"]` block.** No toggle, and it still carried the retired deck red.
- **CTA and focus ring moved to orange.** CLAUDE.md names orange as the CTA colour; the old white pill came from the IAAC deck. Focus is orange so it stays visible on dark *and* white (3.27:1 on white clears the 3:1 UI-component bar, 6.06:1 on black).
- **Verdict tokens follow the profile's pills**, dropping the deck's green/amber: ALLOW white, BLOCK orange, REVIEW zinc.
- **`MotionProvider` created.** `ThemeProvider` also carried `<MotionConfig reducedMotion="user">`; unwrapping it wholesale would have silently dropped reduced-motion support.
- **`suppressHydrationWarning` kept on `<html>`** — not for next-themes, but because extensions write classes and `data-*` onto `<html>` before React hydrates.
- **`VerdictBadge` deleted**, replaced by `VerdictPill` at its 3 call sites. `StatusBadge` stays.
- **`Section`'s own `tone` prop left alone.** Section surfaces are the Home stage's call.

## Open questions for Priyadharshan
- **"The real IAAC uses on-box AI and 240+ MITRE-mapped rules"** (`TerminalCard`, interactive mode) — carried over verbatim, not edited. CLAUDE.md bans unverified IAAC specs. Confirm the number or replace the line.
- **Footer still carries the retired positioning line** ("AI-driven cybersecurity platforms for enterprises and governments, from India, for the world."). CLAUDE.md says retire it; the approved plan deferred Footer to the Home stage.
- **Home hero copy** is still the old line; the Home stage replaces it.

## Known items the next stage inherits
- `.label` in `globals.css` is mono and uppercase, a second label voice beside `Eyebrow`. It goes when pages migrate to `Eyebrow`.
- `ArrowLink` in `Button.tsx` has no call sites and no longer carries an arrow; its name is a leftover. Decide whether it survives.
- `VerdictTriptych` still does a 3D `rotateX` flip-in — worth revisiting on the IAAC stage.
- Header is transparent over white sections, so it reads muddy there. Deferred to the Home stage with the rest of the Header/Footer restyle.

## What failed
- **Never run `npm run build` while `next dev` is running.** `next build` overwrites `.next` and the dev server then 404s its CSS, so pages render unstyled. This silently made several QA passes meaningless until a styles-applied assertion caught it. QA specs must assert the stylesheet applied, not just check overflow.
- Two real defects the sweep caught and fixed: the home hero clipped "India." at 375 (inline-block words with a non-breaking space inside and no break opportunity between them), and `/products/iaac` broke hydration under `prefers-reduced-motion` (`WordReveal` rendered a different tree server vs client). Both pre-existing; the first was exposed by stage 1's heavier, looser headings.

## Next step
Start the **Home** stage: rebuild `/` against the profile, including the Header and Footer restyle and the retired copy lines above. Do not re-read the brand PDF — the brand rules are in `CLAUDE.md`.
