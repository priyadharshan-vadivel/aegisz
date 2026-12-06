# HANDOFF — AegisZ website rebuild

## Goal
Rebuild the site to match the AegisZ Company Profile 2026. **Stage 1 (tokens +
base components), Home, the Products stage (IAAC, Cyber Sandbox, Products hub)
and Stage 3.5 (home restructure, motion system, leadership, Sandbox trim) are
done and pushed.** Next stage is **Services**.

## Read these first, not the PDF
- `CLAUDE.md` — brand, copy and workflow rules. Two rules changed in Stage 3.5:
  **Vision and Mission are verbatim from the profile; do not reword**, and
  **leadership is two people only**.
- **`docs/copy.md` — the profile's approved copy, verbatim**, now including
  Vision and Mission (profile page 5) and the narrowed leadership table.
  **Do not re-read `brand/*.pdf`.** If a claim is not in `copy.md` or
  `CLAUDE.md`, it has no support: delete it, do not invent a replacement.
- `docs/website-upgrade-plan.md` — per-page SEO titles and descriptions. Read
  only the rows for the pages you are building.

## Done in Stage 3.5 (this chat)
Six commits, one concern each.

1. **Hero background.** `src/components/hero/IntentPaths.tsx` replaces
   `ShieldPoster`; `src/components/three/` is gone. A hairline grid and three
   intent paths whose commands travel to ALLOW / BLOCK / REVIEW nodes, in the
   profile's pill set. Transform and opacity only, aria-hidden and absolutely
   positioned, an IntersectionObserver parks it off-screen, and the CSS kill
   switch freezes it under reduced motion. Two framings from one source: a
   phone crops the 16:10 drawing to a third of its width, which cut the verdict
   column off, so the narrow variant recentres on that column and fades from
   the top instead of the left.
2. **Home order.** Hero → **Vision and Mission** → **Why AegisZ** + the three
   pillars → the previous sections, unchanged. Every eyebrow and ghost numeral
   below moved up one (Vision 01 … Leadership 06).
3. **Motion kit** in `src/components/motion/`, with an `index.ts` that states
   the house rules. Added `Stagger`/`StaggerItem`, `LineDraw`, `ParallaxLayer`
   and `ScrollProgress` to the existing `Reveal`, `Magnetic`, `Marquee`,
   `MotionProvider` and `WordReveal`.
4. **Motion applied** to Home, `/products`, `/products/iaac`,
   `/products/cyber-sandbox`, `/contact` and `/design-services`.
5. **Leadership** cut to the two founders, with the profile's portraits.
6. **Sandbox trimmed** to what the documents say.

## Decisions made in Stage 3.5
- **Vision and Mission were missing from `docs/copy.md`.** They are in the
  profile (page 5, "02 Vision & Mission") but had never been transcribed, so
  the job stopped and Priyadharshan approved both verbatim. They now live in
  `company.ts` and are recorded in `copy.md`. The mission keeps **"empowering"**
  against CLAUDE.md's buzzword rule, because the profile's wording wins. The
  retired "top 10 by 2030" vision and the five-item mission list are gone.
- **The three pillars are `copy.md`'s trio** — Cybersecurity Solutions /
  Product Engineering / Technology Ecosystem. The job named "Cybersecurity
  technology / Product engineering / Enterprise security solutions", which is
  the **descriptor line**, not the pillars. Confirmed before building.
- **"Why AegisZ" is the former Overview section**, re-labelled. There is no
  "why this company" statement in the source, so it uses the profile's overview
  line and adds no claim.
- **Leadership is two people, by Priyadharshan's decision**: Founder & CEO and
  Co-founder & CTO. Satyajith Palliyil and Vadivel S are out of `company.ts`,
  `copy.md` and `CLAUDE.md`, each of which records that it was deliberate. The
  two `summary` lines are his own wording, not the profile's — do not reword
  them either. No Person JSON-LD was added: there is no schema plan yet.
- **Portraits ship at 480px, not the 800px the job asked for.** The profile's
  embedded images are 480×480; anything larger is an upscale. WebP at 14 and
  16 KB, from profile page 13 (**not** page 9 — the profile has 14 pages, and
  leadership is the thirteenth).
- **The hero keeps one CTA.** The job said to keep "the Book a demo CTA and the
  secondary CTA" — the hero has only ever had one button, per CLAUDE.md's hero
  rule. The approved pair is on the closing band, and both are untouched.
- **The Sandbox scorecard illustration is deleted.** It drew an interface the
  documents do not describe: a mission line, four segmented fill levels and a
  "verified from environment telemetry" footer. The four measures it was built
  around are the profile's and remain, as a row of words, over a hairline field
  that depicts nothing. The paraphrased line "Each mission is assessed from what
  actually changed in the environment" went with it. **Everything else on that
  page is sourced and stays, "Designed for" included** — it is in `copy.md`.
- **No CountUp in the motion kit, deliberately.** We publish no figures, so
  there is nothing to count up to. Do not add one.
- **The terminal card already typed and looped**, so it was not rebuilt. What it
  gained is an IntersectionObserver: a transcript that loops for as long as the
  tab is open should not run while nobody can see it.

## Home before/after (the measured result)
Production build, Lighthouse 12 desktop, median of three runs each, baseline
built from `bdae52e` in a scratch worktree so the comparison is like-for-like.

| | before | after |
|---|---|---|
| First Load JS | 175 kB | 182 kB |
| Total bytes | 314 KiB | 328 KiB |
| Performance | 100 | **99** |
| Accessibility | 96 | 96 |
| Best practices | 96 | 96 |
| SEO | 100 | 100 |
| LCP | 0.7 s | 0.7 s |
| CLS | 0.001 | 0.001 |
| TBT | 20 ms | 10 ms |

**Performance lost one point**, and it is real rather than noise (before ran
100/99/100, after ran 99/99/99). The only metric that moved is Speed Index,
0.9 s → 1.0 s: scroll reveals delay the point at which the page looks settled.
LCP, CLS and TBT are unchanged or better, and the target is 90+.

Other pages gained weight where they gained motion: `/contact` 123 → 175 kB is
the biggest jump, because it had no framer-motion at all before. If that page
ever needs to be lean, its three staggered panels are the first thing to drop.

## QA this stage passed
At 375 / 768 / 1440 on `/`, `/products`, `/products/iaac`,
`/products/cyber-sandbox`, `/contact`, `/design-services`, `/trust`, `/privacy`
and `/terms`: no horizontal overflow, exactly one `h1`, no skipped heading
level, every image with `alt`, every `target="_blank"` with
`rel="noopener noreferrer"`, every link with an accessible name, no console
error, and **no text below WCAG AA contrast**.

Motion specifically: the hero background moves, sets `data-idle` and freezes
when scrolled away, and does not move at all under `prefers-reduced-motion`;
every reveal on every page still arrives under reduced motion once scrolled to;
no overlay intercepts a CTA (`ParallaxLayer` is `pointer-events-none`).

The Sandbox early-access form at all three widths: seven real controls, all
labelled (the eighth is the honeypot, `tabindex="-1"` and `aria-hidden`), an
empty submit shows errors and focuses the first bad field with no network call.

`npm run build` green, `npm test` 85/85, lint and typecheck clean.

## Waived against hallmark, on brand grounds
Carried forward from earlier stages and re-confirmed: **gate 67** (uppercase
tracked labels) and **gate 64** (mono labels) are CLAUDE.md's own eyebrow and
terminal specs; **gate 7b** (pure `#fff`) is the brand palette's `--az-white`;
**gate 20** (no Hallmark stamp) does not apply — CLAUDE.md says keep the AegisZ
brand and never adopt a hallmark theme; **gate 41** "accent-ink vs accent 1.00:1"
is a false positive, since accent-ink *is* the accent used as text on dark
(6.06:1, documented in `theme.css`). **Gate 48** on `Marquee.tsx` (`#000` inside
a `mask-image`) predates this stage and is an alpha stencil, not a colour.
`hairline` was not run: it generates isometric figures and none were added —
it is not a linter.

## What failed / traps
- **The brand PDF vanished from `brand/` mid-job.** It was there when the job
  started and gone an hour later; nothing in this job deletes it, and the
  folder is inside OneDrive. The portraits were taken from the byte-identical
  copy at `C:\Users\<user>\Downloads\AegisZ_Company_Profile_2026.pdf`. **Put a
  copy back in `brand/` (still gitignored) before the next stage.**
- `docs/AegisZ_Company_Profile_2026.md`, a markdown conversion of the whole
  profile, sits **untracked** in `docs/`. It is not committed and no stage has
  decided whether it should be. It confirmed the Vision and Mission wording.
- `pkill -f "next start"` does not kill the server on Windows. Kill by port:
  `Get-NetTCPConnection -LocalPort 3100 -State Listen | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }`
- **A server left running from before a rebuild serves stale chunk names** and
  every asset 404s, which silently invalidates a Lighthouse run — the first
  baseline in this job had to be thrown away and re-measured from a worktree.
  Always restart the server after `npm run build`.
- Git Bash rewrites a bare `/` argument into a Windows path. Prefix a script
  that takes URL paths with `MSYS_NO_PATHCONV=1`.
- `git add a b c` where one pathspec does not match **stages nothing and still
  lets the commit run**, which produced one incomplete commit that had to be
  amended. Stage, then check `git status` before committing.
- `npm test` fails if the dev server has clobbered `.next`: run `npm run build`
  first.
- `/services`, `/about` and `/partnerships` still 404, so Next's prefetches of
  them log 404s in the console on every page. Expected until their stages land.
- An SVG `<mask>` reads **luminance**: a gradient of black at varying opacity
  hides everything. Ramp white from black instead.

## Left
Services → About → Partnerships → SEO → security hardening → full QA.

## Next step
**Services.** Build `/services` plus `/services/assessment-advisory`,
`/services/enterprise-solutions` and `/services/security-engineering` from the
four core offerings in `docs/copy.md`, and 301 `/design-services` →
`/services/security-engineering` in `next.config.ts`. `/design-services` still
has old copy and still uses `ClosingCta` from `sections/home.tsx`; deleting that
page is what finally retires `ClosingCta`. Apply the motion kit to the new pages
as the existing ones use it: `Stagger` for lists, `LineDraw` for section rules,
`ScrollProgress` for any numbered sequence, and the `interactive` prop on
`NumberedCard` wherever a card is a link.

Also outstanding, not this stage's scope: Lighthouse flags **`target-size`** on
the header and footer nav links at 96 accessibility on every page. It predates
this stage; fix it when the header and footer are next opened.
