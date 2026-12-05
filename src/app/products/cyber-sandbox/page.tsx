import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LinkButton } from "@/components/ui/Button";
import { NumberedCard } from "@/components/ui/NumberedCard";
import { Reveal } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { Scorecard } from "@/components/sections/sandbox";
import { EarlyAccessForm } from "@/components/sections/EarlyAccessForm";
import { sandbox } from "@/content/sandbox";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  // The plan's row, minus the brand: the layout template appends " · AegisZ".
  title: "Practical Cyber Sandbox | Hands-On Cyber Labs",
  description:
    "A browser-based cyber range where learners and security teams run real defensive missions in isolated environments. Working prototype available.",
  path: "/products/cyber-sandbox",
});

/*
 * /products/cyber-sandbox. Every string comes from src/content/sandbox.ts, which
 * is docs/copy.md verbatim.
 *
 * It is a prototype, so the only action on the page is "Request early access" —
 * no pricing, no plans, nothing to buy and nothing to sign up for. The hero
 * carries no pill (CLAUDE.md), so "Prototype available" and the status line sit
 * in the strip directly beneath it.
 *
 * Shapes differ from the homepage and the IAAC page: a status strip, a lead
 * paragraph beside a mission list, the scorecard illustration in a split, a 2x2
 * numbered grid with the "designed for" list sharing its section, and the form
 * in an asymmetric split.
 */
export default function CyberSandboxPage() {
  return (
    <>
      {/* ---------------- Hero (dark) ---------------- */}
      <section aria-labelledby="sandbox-hero" className="overflow-hidden">
        <Container className="pt-14 pb-20 sm:pt-24 sm:pb-24">
          <h1 id="sandbox-hero" className="max-w-[20ch] text-display text-fg">
            {sandbox.name}
          </h1>
          <p className="mt-8 max-w-[40ch] text-lead text-fg-muted">{sandbox.subtitle}</p>
          <div className="mt-10">
            <Magnetic className="flex sm:inline-flex">
              <LinkButton href="#early-access" size="lg" className="w-full sm:w-auto">
                Request early access
              </LinkButton>
            </Magnetic>
          </div>
        </Container>
      </section>

      {/* ---------------- Status strip (dark) ---------------- */}
      <section aria-label="Availability" className="border-y border-border bg-surface">
        <Container className="flex flex-col gap-5 py-8 md:flex-row md:items-center md:gap-10">
          <p className="inline-flex w-fit shrink-0 items-center rounded-pill border border-dashed border-accent px-4 py-1.5 font-mono text-label uppercase text-accent">
            {sandbox.label}
          </p>
          <p className="max-w-measure text-body text-fg-muted">{sandbox.status}</p>
        </Container>
      </section>

      {/* ---------------- 01 What it is + missions (white) ---------------- */}
      <section id="overview" aria-labelledby="sandbox-overview-title" className="bg-white py-section">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">
            <div>
              <Eyebrow number="01" tone="light" className="mb-5">
                What it is
              </Eyebrow>
              <h2 id="sandbox-overview-title" className="max-w-[22ch] text-h2 text-ink">
                Practice, not slides
              </h2>
              <p className="mt-7 max-w-measure text-lead text-zinc-500">{sandbox.intro}</p>
            </div>
            <div className="lg:pt-4">
              <h3 className="text-sm font-medium text-zinc-500">Missions</h3>
              <ul className="mt-6">
                {sandbox.missions.map((m, i) => (
                  <Reveal as="li" key={m} delay={i * 0.04}>
                    <div className="flex items-baseline gap-5 border-t border-zinc-200 py-5">
                      <span aria-hidden className="font-mono text-[0.8125rem] tabular-nums text-accent-text">
                        0{i + 1}
                      </span>
                      <span className="text-h3 text-ink">{m}</span>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------------- 02 Scorecard (dark) ---------------- */}
      <section id="scorecard" aria-labelledby="scorecard-title" className="py-section">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-20">
            <div>
              <Eyebrow number="02" className="mb-5">
                Skill verification
              </Eyebrow>
              <h2 id="scorecard-title" className="max-w-[18ch] text-h2 text-fg">
                Practical Readiness Scorecard
              </h2>
              <p className="mt-7 max-w-measure text-lead text-fg-muted">
                Each mission is assessed from what actually changed in the environment.
              </p>
              <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
                {sandbox.scorecard.map((s) => (
                  <li key={s} className="flex items-center gap-2.5 text-body text-fg-muted">
                    <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <Reveal>
              <Scorecard />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ---------------- 03 Capabilities + who it's for (white) ---------------- */}
      <section id="capabilities" aria-labelledby="sandbox-cap-title" className="bg-white py-section">
        <Container className="relative">
          <div className="max-w-3xl">
            <Eyebrow number="03" tone="light" className="mb-5">
              Capabilities
            </Eyebrow>
            <h2 id="sandbox-cap-title" className="text-h2 text-ink">
              What the platform gives you
            </h2>
          </div>
          <ul className="mt-16 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {sandbox.capabilities.map((c, i) => (
              <Reveal as="li" key={c.number} delay={(i % 2) * 0.06}>
                <NumberedCard
                  number={c.number}
                  title={c.title}
                  body={c.body}
                  tone="light"
                  titleAs="h3"
                  className="h-full"
                />
              </Reveal>
            ))}
          </ul>

          <div className="mt-24 border-t border-zinc-200 pt-14">
            <h3 className="text-sm font-medium text-zinc-500">Designed for</h3>
            <ul className="mt-8 grid gap-x-16 gap-y-6 sm:grid-cols-2">
              {sandbox.designedFor.map((d) => (
                <li key={d} className="flex items-baseline gap-3.5 text-h3 text-ink">
                  {/* accent-text, not accent: #FF5100 is 3.27:1 on white. */}
                  <span aria-hidden className="text-[0.6em] leading-none text-accent-text">
                    ◆
                  </span>
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ---------------- 04 Early access (dark) ---------------- */}
      <Section id="early-access" labelledBy="early-access-title" className="border-t border-border">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Built by hand, not with SectionHeading: this is a two-column section, and the
              ghost numeral would land on the form in the right-hand column. */}
          <div>
            <Eyebrow number="04" className="mb-5">
              Early access
            </Eyebrow>
            <h2 id="early-access-title" className="max-w-[18ch] text-h2 text-fg">
              Request access to the prototype
            </h2>
            <p className="mt-6 max-w-measure text-lead text-fg-muted">
              Tell us who you are and what you&apos;d use it for. We&apos;ll be in touch about access as the platform
              develops.
            </p>
          </div>
          <div className="lg:pt-2">
            <EarlyAccessForm />
          </div>
        </div>
      </Section>
    </>
  );
}
