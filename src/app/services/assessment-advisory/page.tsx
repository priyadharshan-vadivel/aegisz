import { Container } from "@/components/ui/Container";
import { CTABand } from "@/components/ui/CTABand";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LinkButton } from "@/components/ui/Button";
import { ProcessSteps } from "@/components/ui/ProcessSteps";
import { LineDraw, WordReveal } from "@/components/motion";
import { howWeWork, servicePage } from "@/content/services";
import { JsonLd, breadcrumbLd, serviceLd } from "@/lib/ld";
import { pageMetadata } from "@/lib/metadata";

const page = servicePage("/services/assessment-advisory");

export const metadata = pageMetadata({ ...page.meta, path: page.path });

/*
 * Offering 01. The source gives this offering one sentence, one pillar line and
 * nothing else — no audience, no engagement path — so this page is deliberately
 * four sections rather than filled out with copy the profile does not support.
 * More is coming from Priyadharshan; until it does, nothing here is invented.
 *
 * What carries the page instead is type and motion: the offering's own sentence
 * runs at statement size and brightens word by word as it passes, which is this
 * page's signature motion. Dark hero, dark statement on the raised surface,
 * white process, dark band — the opposite alternation to /services/enterprise-solutions,
 * so the two thin pages do not read as one template.
 */
export default function AssessmentAdvisoryPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: page.short, path: page.path },
        ])}
      />
      <JsonLd data={serviceLd({ name: page.offering.title, description: page.offering.body, path: page.path })} />

      <section aria-labelledby="aa-title">
        <Container className="pt-14 pb-20 sm:pt-24 sm:pb-24">
          <h1 id="aa-title" className="max-w-[18ch] text-display text-fg">
            {page.offering.title}
          </h1>
          <p className="mt-8 max-w-measure text-lead text-fg-muted">{page.pillar.body}</p>
          <div className="mt-10">
            <LinkButton href={`/contact?interest=${page.interest}`} size="lg">
              Talk to us
            </LinkButton>
          </div>
        </Container>
      </section>

      <section aria-labelledby="aa-what-title" className="bg-surface py-section">
        <Container>
          <Eyebrow number="01" className="mb-8">
            What we do
          </Eyebrow>
          {/* Signature motion. The text is the offering's own sentence, verbatim. */}
          <WordReveal id="aa-what-title" text={page.offering.body} className="max-w-[34ch] text-statement" />
          <LineDraw className="mt-16 border-border-strong" />
        </Container>
      </section>

      <section aria-labelledby="aa-how-title" className="bg-white py-section">
        <Container>
          <h2 id="aa-how-title" className="text-h2 text-ink">
            How we work
          </h2>
          <ProcessSteps steps={howWeWork} tone="light" className="mt-16" />
        </Container>
      </section>

      <CTABand id="aa-cta" title="Tell us what you need to protect" cta={{ href: `/contact?interest=${page.interest}`, label: "Talk to us" }} />
    </>
  );
}
