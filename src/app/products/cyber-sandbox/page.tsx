import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LinkButton } from "@/components/ui/Button";
import { Magnetic, Stagger, StaggerItem } from "@/components/motion";
import { HairlineField } from "@/components/sections/sandbox";
import { EarlyAccessForm } from "@/components/sections/EarlyAccessForm";
import { sandbox } from "@/content/sandbox";
import Link from "next/link";
import { JsonLd, breadcrumbLd, softwareLd } from "@/lib/ld";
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
 * paragraph beside a mission list, a full-width row of the four scorecard
 * measures, a 2x2 numbered grid with the "designed for" list sharing its
 * section, and the form in an asymmetric split.
 *
 * Trimmed on the Stage 3.5 job, because the platform is still in development:
 * the Practical Readiness Scorecard illustration is gone. It drew a mission
 * line, segmented fill levels and a "verified from environment telemetry"
 * footer, none of which the source describes, and a drawing of an interface
 * reads as a feature list however it is captioned. The four measures it was
 * built around are the profile's and stay, as words.
 */
export default function CyberSandboxPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Products", path: "/products" }, { name: sandbox.shortName, path: sandbox.href }])} />
      {/* Browser-based (docs/copy.md), so the OS is the browser. No offers or price: it is a prototype. */}
      <JsonLd
        data={softwareLd({
          name: sandbox.name,
          description: sandbox.oneLiner,
          path: sandbox.href,
          applicationCategory: "EducationalApplication",
          operatingSystem: "Web browser",
        })}
      />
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
          <p className="w-fit shrink-0 font-mono text-label uppercase text-accent">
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
              <Eyebrow tone="light" className="mb-5">
                What it is
              </Eyebrow>
              <h2 id="sandbox-overview-title" className="max-w-[22ch] text-h2 text-ink">
                Practice, not slides
              </h2>
              <p className="mt-7 max-w-measure text-lead text-zinc-500">{sandbox.intro}</p>
            </div>
            <div className="lg:pt-4">
              <h3 className="text-sm font-medium text-zinc-500">Missions</h3>
              <Stagger as="ul" className="mt-6">
                {sandbox.missions.map((m) => (
                  <StaggerItem as="li" key={m}>
                    <div className="border-t border-zinc-200 py-5">
                      <span className="text-h3 text-ink">{m}</span>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------------- 02 Skill verification (dark) ---------------- */}
      <section id="scorecard" aria-labelledby="scorecard-title" className="relative overflow-hidden py-section">
        {/* Decorative only. The scorecard illustration that used to sit here
            drew an interface the documents do not describe. */}
        <HairlineField className="absolute inset-x-0 bottom-0 -z-10 h-56" />
        <Container>
          <div className="max-w-3xl">
            <Eyebrow className="mb-5">
              Skill verification
            </Eyebrow>
            <h2 id="scorecard-title" className="text-h2 text-fg">
              Practical Readiness Scorecard
            </h2>
          </div>
          {/* The four measures the profile names, and nothing beyond them. */}
          <Stagger as="ul" className="mt-14 border-b border-border-strong">
            {sandbox.scorecard.map((measure) => (
              <StaggerItem as="li" key={measure}>
                <p className="border-t border-border-strong py-6 text-statement text-fg">{measure}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* ---------------- 03 Capabilities + who it's for (white) ---------------- */}
      <section id="capabilities" aria-labelledby="sandbox-cap-title" className="bg-white py-section">
        <Container className="relative">
          <div className="max-w-3xl">
            <h2 id="sandbox-cap-title" className="text-h2 text-ink">
              What the platform gives you
            </h2>
          </div>
          <Stagger as="ul" className="mt-16">
            {sandbox.capabilities.map((c) => (
              <StaggerItem as="li" key={c.number}>
                <div className="border-t border-zinc-200 py-8 md:grid md:grid-cols-[2fr_3fr] md:gap-16">
                  <h3 className="text-h3 text-ink">{c.title}</h3>
                  <p className="mt-3 max-w-measure text-body text-zinc-500 md:mt-0">{c.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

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
            <Eyebrow className="mb-5">
              Early access
            </Eyebrow>
            <h2 id="early-access-title" className="max-w-[18ch] text-h2 text-fg">
              Request access to the prototype
            </h2>
            <p className="mt-6 max-w-measure text-lead text-fg-muted">
              Tell us who you are and what you&apos;d use it for. We&apos;ll be in touch about access as the platform
              develops.
            </p>
            <p className="mt-6 max-w-measure text-body text-fg-muted">
              Its pre-execution threat defence missions are powered by{" "}
              <Link href="/products/iaac" className="font-medium text-accent underline-offset-4 hover:underline">
                AegisZ IAAC
              </Link>
              .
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
