import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button, LinkButton } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RuleCard } from "@/components/ui/RuleCard";
import { VerdictPill } from "@/components/ui/VerdictPill";
import { ProcessSteps, type ProcessStep } from "@/components/ui/ProcessSteps";
import { CTABand } from "@/components/ui/CTABand";
import { TerminalCard } from "@/components/ui/TerminalCard";
import { cn } from "@/lib/cn";
import type { Tone } from "@/components/ui/tone";

/*
 * Internal reference for the stage-1 component set. Every primitive appears on a
 * dark section and again on a white one, because the site has no theme toggle and
 * each section owns its surface — a component that only works on black is a bug
 * we want to see here rather than on a page.
 *
 * Not a public page: noindex, disallowed in robots.ts, and a 404 on production builds.
 */
export const metadata: Metadata = {
  title: "Components preview",
  robots: { index: false, follow: false },
};

const steps: ProcessStep[] = [
  { number: "01", label: "Understand", body: "Map the estate, the risks and who needs to approve what." },
  { number: "02", label: "Design", body: "Choose the controls and the failure modes before any code." },
  { number: "03", label: "Engineer", body: "Build it, with the tests and the audit trail alongside." },
  { number: "04", label: "Validate", body: "Attack it, measure it, hand over what we found." },
];

const pillars = [
  { number: "01", title: "Cybersecurity Solutions", body: "Assessment, advisory and enterprise security delivery." },
  { number: "02", title: "Product Engineering", body: "Proprietary security products, built and maintained in-house." },
  { number: "03", title: "Technology Ecosystem", body: "Security engineering tailored to the estate it protects." },
];

/** Small caption above each specimen. A paragraph, not a heading: it keeps the page's heading order clean. */
function Label({ children, tone }: { children: React.ReactNode; tone: Tone }) {
  return (
    <p className={cn("text-label uppercase", tone === "dark" ? "text-fg-subtle" : "text-zinc-500")}>{children}</p>
  );
}

function Specimen({ name, tone, children }: { name: string; tone: Tone; children: React.ReactNode }) {
  return (
    <div className={cn("border-t pt-8", tone === "dark" ? "border-border" : "border-zinc-200")}>
      <Label tone={tone}>{name}</Label>
      <div className="mt-8">{children}</div>
    </div>
  );
}

/** The whole set, rendered against one surface. */
function ComponentSet({ tone, idPrefix }: { tone: Tone; idPrefix: string }) {
  return (
    <div className="space-y-16">
      <Specimen name="Eyebrow" tone={tone}>
        <div className="space-y-4">
          <Eyebrow tone={tone}>Company overview</Eyebrow>
          <Eyebrow tone={tone}>
            Company overview
          </Eyebrow>
        </div>
      </Specimen>

      <Specimen name="SectionHeading, with ghost number" tone={tone}>
        <SectionHeading
          id={`${idPrefix}-heading`}
          surface={tone}
          eyebrow="What we do"
          title="Defend what matters."
          body="Cybersecurity technology, product engineering and enterprise security solutions. Built in India."
        />
      </Specimen>

      <Specimen name="RuleCard" tone={tone}>
        <ul className="grid gap-10 sm:grid-cols-3">
          {pillars.map((p) => (
            <RuleCard key={p.number} as="li" tone={tone} title={p.title} body={p.body} />
          ))}
        </ul>
      </Specimen>

      <Specimen name="VerdictPill" tone={tone}>
        <div className="flex flex-wrap items-center gap-3">
          <VerdictPill tone={tone} verdict="allow" />
          <VerdictPill tone={tone} verdict="block" />
          <VerdictPill tone={tone} verdict="review" />
          <VerdictPill tone={tone} verdict="review" live />
        </div>
      </Specimen>

      <Specimen name="ProcessSteps" tone={tone}>
        <ProcessSteps tone={tone} steps={steps} />
      </Specimen>

      <Specimen name="Buttons" tone={tone}>
        <div className="flex flex-wrap items-center gap-3">
          <LinkButton href="/contact" size="lg">
            Talk to us
          </LinkButton>
          <LinkButton
            href="/products/iaac"
            variant="secondary"
            size="lg"
            className={tone === "light" ? "border-zinc-200 text-ink hover:border-zinc-500 hover:bg-zinc-100" : undefined}
          >
            See IAAC
          </LinkButton>
          <Button variant="ghost" className={tone === "light" ? "text-zinc-500 hover:text-ink" : undefined}>
            Ghost
          </Button>
        </div>
      </Specimen>

      <Specimen name="TerminalCard, always a dark panel" tone={tone}>
        <TerminalCard mode="still" />
      </Specimen>
    </div>
  );
}

export default function ComponentsPreview() {
  // Production builds ship a 404 here; previews and local builds keep the reference page.
  if (process.env.VERCEL_ENV === "production") notFound();
  return (
    <>
      {/* ---------- page header ---------- */}
      <section aria-labelledby="preview-title" className="bg-bg">
        <Container className="py-section">
          <h1 id="preview-title" className="text-display text-fg">
            Components
          </h1>
          <p className="mt-6 max-w-measure text-lead text-fg-muted">
            The stage-1 set, on both surfaces. Not a public page.
          </p>
        </Container>
      </section>

      {/* ---------- type scale ---------- */}
      <section aria-labelledby="type-title" className="border-t border-border bg-bg">
        <Container className="py-section">
          <h2 id="type-title" className="text-h2 text-fg">
            Type scale
          </h2>
          <div className="mt-12 space-y-10">
            {(
              [
                ["display", "text-display", "Defend What Matters."],
                ["h1", "text-h1", "Defend What Matters."],
                ["statement", "text-statement", "Defend What Matters."],
                ["h2", "text-h2", "Defend What Matters."],
                ["h3", "text-h3", "Defend What Matters."],
                ["lead", "text-lead", "AegisZ is an Indian cybersecurity technology and solutions company."],
                ["body", "text-body", "AegisZ is an Indian cybersecurity technology and solutions company."],
              ] as const
            ).map(([name, cls, sample]) => (
              <div key={name} className="border-t border-border pt-6">
                <Label tone="dark">{name}</Label>
                <p className={cn("mt-4 text-fg", cls)}>{sample}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- palette ---------- */}
      <section aria-labelledby="palette-title" className="border-t border-border bg-bg">
        <Container className="py-section">
          <h2 id="palette-title" className="text-h2 text-fg">
            Palette
          </h2>
          <ul className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {(
              [
                ["accent", "bg-accent"],
                ["accent-text", "bg-[var(--ae-accent-text)]"],
                ["bg / black", "bg-bg"],
                ["ink", "bg-ink"],
                ["white", "bg-white"],
                ["zinc-100", "bg-zinc-100"],
                ["zinc-200", "bg-zinc-200"],
                ["zinc-400", "bg-zinc-400"],
                ["zinc-500", "bg-zinc-500"],
                ["surface", "bg-surface"],
                ["surface-2", "bg-surface-2"],
                ["border-strong", "bg-border-strong"],
              ] as const
            ).map(([name, cls]) => (
              <li key={name}>
                <div className={cn("h-20 rounded-md border border-border", cls)} />
                <p className="mt-3 font-mono text-[0.75rem] text-fg-muted">{name}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------- dark surface ---------- */}
      <section aria-labelledby="dark-title" className="border-t border-border bg-bg">
        <Container className="py-section">
          <h2 id="dark-title" className="text-h2 text-fg">
            On a dark section
          </h2>
          <div className="mt-16">
            <ComponentSet tone="dark" idPrefix="dark" />
          </div>
        </Container>
      </section>

      {/* ---------- light surface ---------- */}
      <section aria-labelledby="light-title" className="bg-white">
        <Container className="py-section">
          <h2 id="light-title" className="text-h2 text-ink">
            On a white section
          </h2>
          <div className="mt-16">
            <ComponentSet tone="light" idPrefix="light" />
          </div>
        </Container>
      </section>

      {/* ---------- interactive terminal ---------- */}
      <section aria-labelledby="interactive-title" className="border-t border-zinc-200 bg-white">
        <Container className="py-section">
          <h2 id="interactive-title" className="text-h2 text-ink">
            TerminalCard, interactive
          </h2>
          <div className="mt-12 max-w-3xl">
            <TerminalCard mode="interactive" tone="light" />
          </div>
        </Container>
      </section>

      {/* ---------- CTABand, both surfaces ---------- */}
      <CTABand
        id="preview-cta-dark"
        eyebrow="CTABand, dark"
        title="Talk to our engineers."
        body="Tell us what you are protecting and we will tell you what we would do."
        cta={{ label: "Contact us", href: "/contact" }}
        secondary={{ label: "See IAAC", href: "/products/iaac" }}
      />
      <CTABand
        id="preview-cta-light"
        tone="light"
        eyebrow="CTABand, light"
        title="Talk to our engineers."
        body="Tell us what you are protecting and we will tell you what we would do."
        cta={{ label: "Contact us", href: "/contact" }}
        secondary={{ label: "See IAAC", href: "/products/iaac" }}
      />
    </>
  );
}
