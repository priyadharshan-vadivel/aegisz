import { Container } from "@/components/ui/Container";
import { CTABand } from "@/components/ui/CTABand";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LinkButton } from "@/components/ui/Button";
import { ProcessSteps } from "@/components/ui/ProcessSteps";
import { LineDraw, Reveal, ScrollProgress } from "@/components/motion";
import { howWeWork, servicePage } from "@/content/services";
import { JsonLd, breadcrumbLd, serviceLd } from "@/lib/ld";
import { pageMetadata } from "@/lib/metadata";

const page = servicePage("/services/enterprise-solutions");

export const metadata = pageMetadata({ ...page.meta, path: page.path });

/*
 * Offering 02. Thin for the same reason as /services/assessment-advisory: the
 * profile gives the offering one sentence and a pillar line, and nothing here is
 * written to fill the gap. Deliberately no vendor, category or product names —
 * no XDR, PAM, OT or email security — because the profile names none.
 *
 * Signature motion: the four steps run DOWN the page beside a rule that fills as
 * the section passes, so the reader can see how far through the sequence they
 * are. White statement, dark process: the reverse of offering 01's page.
 */
export default function EnterpriseSolutionsPage() {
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

      <section aria-labelledby="es-title">
        <Container className="pt-14 pb-20 sm:pt-24 sm:pb-24">
          <h1 id="es-title" className="max-w-[20ch] text-display text-fg">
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

      {/* No heading: the offering's own sentence is the section, and the profile
          has no heading for it. Labelled for assistive tech instead of inventing one. */}
      <section aria-label="What we do" className="bg-white py-section">
        <Container>
          <Eyebrow number="01" tone="light" className="mb-8">
            What we do
          </Eyebrow>
          <Reveal>
            <p className="max-w-[36ch] text-statement text-ink">{page.offering.body}</p>
          </Reveal>
          <LineDraw className="mt-16 border-zinc-200" />
        </Container>
      </section>

      <section aria-labelledby="es-how-title" className="bg-surface py-section">
        <Container>
          <Eyebrow number="02" className="mb-5">
            How we work
          </Eyebrow>
          <h2 id="es-how-title" className="max-w-[24ch] text-h2 text-fg">
            Understand, design, engineer, validate
          </h2>
          {/* The rail's default track is zinc-200, which is a bright line on a
              dark surface; border-strong keeps it a hairline. */}
          <ScrollProgress className="mt-16 pl-8 sm:pl-12" railClassName="bg-border-strong">
            <ProcessSteps steps={howWeWork} layout="stack" />
          </ScrollProgress>
        </Container>
      </section>

      <CTABand
        id="es-cta"
        tone="light"
        title="Tell us what you need to protect"
        cta={{ href: `/contact?interest=${page.interest}`, label: "Talk to us" }}
      />
    </>
  );
}
