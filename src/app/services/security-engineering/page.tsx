import { Section, SectionHeading } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Bento, span } from "@/components/ui/Bento";
import { CTABand } from "@/components/ui/CTABand";
import { LinkButton } from "@/components/ui/Button";
import { ProcessSteps } from "@/components/ui/ProcessSteps";
import { LineDraw, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { designServices, servicePage } from "@/content/services";
import { JsonLd, breadcrumbLd, serviceLd } from "@/lib/ld";
import { pageMetadata } from "@/lib/metadata";

const page = servicePage("/services/security-engineering");

export const metadata = pageMetadata({ ...page.meta, path: page.path });

/*
 * Offering 03. This page is the old /design-services, moved: the summary, the
 * engagements and the four-step engagement path are its copy. What did not come
 * with it is the "Commercial model" pair — ownership and per-engagement terms —
 * which CLAUDE.md's no-commercial-information rule forbids, and the "Best for"
 * line, which the engagements below already answer in the profile's own terms.
 *
 * Signature motion: the engagement tiles, which are four different sizes and
 * walk in as one sequence. It is the only bento on the services pages.
 */
export default function SecurityEngineeringPage() {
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

      <section aria-labelledby="se-title">
        <Container className="pt-14 pb-20 sm:pt-24 sm:pb-24">
          <h1 id="se-title" className="max-w-[20ch] text-display text-fg">
            {page.offering.title}
          </h1>
          <p className="mt-8 max-w-measure text-lead text-fg-muted">{page.offering.body}</p>
          <div className="mt-10">
            <LinkButton href={`/contact?interest=${page.interest}`} size="lg">
              Talk to us
            </LinkButton>
          </div>
        </Container>
      </section>

      <section aria-labelledby="se-what-title" className="bg-white py-section">
        <Container>
          <SectionHeading
            id="se-what-title"
            eyebrow="What we do"
            number="01"
            surface="light"
            title="Security products engineered to your requirement"
            body={<p>{designServices.summary}</p>}
          />
          <LineDraw className="mt-16 border-zinc-200" />
          <Reveal className="mt-10">
            <p className="max-w-measure text-body text-zinc-500">{page.pillar.body}</p>
          </Reveal>
        </Container>
      </section>

      <Section labelledBy="se-who-title">
        <SectionHeading id="se-who-title" eyebrow="Who it is for" number="02" title="Where a custom build fits" />
        <Stagger className="mt-16">
          <Bento as="ul">
            {designServices.engagements.map((e, i) => (
              <StaggerItem as="li" key={e} className={i === 0 || i === 3 ? span.twoThirds : span.third}>
                <Card className="flex h-full min-h-48 items-end bg-bg">
                  <p className={i === 0 || i === 3 ? "text-h3 text-fg" : "text-lead text-fg"}>{e}</p>
                </Card>
              </StaggerItem>
            ))}
          </Bento>
        </Stagger>
      </Section>

      <section aria-labelledby="se-path-title" className="bg-white py-section">
        <Container>
          <SectionHeading
            id="se-path-title"
            eyebrow="Engagement path"
            number="03"
            surface="light"
            title="Four steps, from requirement to support"
          />
          <ProcessSteps steps={designServices.process} tone="light" className="mt-16" />
        </Container>
      </section>

      {/* The closing copy from /design-services, kept with the page it belongs to. */}
      <CTABand
        id="se-cta"
        title="Have a requirement off-the-shelf tools can't meet?"
        body="Tell us the threat model, compliance obligations and operating environment. We'll come back with an architecture and scope."
        cta={{ href: `/contact?interest=${page.interest}`, label: "Talk to us" }}
      />
    </>
  );
}
