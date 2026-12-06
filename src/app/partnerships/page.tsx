import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CTABand } from "@/components/ui/CTABand";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LineDraw, Reveal, WordReveal } from "@/components/motion";
import { partners, partnersClosing, partnersDisclaimer, pillars } from "@/content/company";
import { JsonLd, breadcrumbLd } from "@/lib/ld";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/cn";

export const metadata = pageMetadata({
  title: "Strategic Relationships and Partnerships",
  description:
    "Cross-border consulting with Metier Genesis and technical research collaboration with Dedcell Security, extending AegisZ's wider technology ecosystem.",
  path: "/partnerships",
});

const ecosystem = pillars[2];

/*
 * Wording is the profile's partner page, verbatim. These are strategic
 * relationships, not a channel: no programme, reseller or distributor language,
 * and no commercial terms. Rhythm: a dense hero, an airy full-bleed statement,
 * then the two relationships as full-width rows, one on white and one on dark.
 * Signature motion: the ecosystem sentence brightens word by word.
 */
export default function PartnershipsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Partnerships", path: "/partnerships" },
        ])}
      />

      <section aria-labelledby="partners-title">
        <Container className="pt-14 pb-20 sm:pt-24 sm:pb-28">
          <Eyebrow className="mb-6">Strategic relationships</Eyebrow>
          <h1 id="partners-title" className="max-w-[16ch] text-display text-fg">
            Partnerships
          </h1>
        </Container>
      </section>

      <section aria-labelledby="partners-ecosystem-title" className="border-y border-border bg-surface py-section">
        <Container>
          <Eyebrow className="mb-8">{ecosystem.title}</Eyebrow>
          <WordReveal id="partners-ecosystem-title" text={ecosystem.body} className="max-w-[28ch] text-statement" />
        </Container>
      </section>

      {partners.map((p, i) => {
        const light = i === 0;
        const id = `partner-${i}`;
        return (
          <section
            key={p.name}
            aria-labelledby={id}
            className={cn("py-section", light ? "bg-white" : "border-t border-border bg-bg")}
          >
            <Container>
              <div className="grid items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
                <div
                  className={cn(
                    "flex h-56 items-center justify-center bg-white p-8 sm:h-64",
                    light ? "border border-zinc-200 lg:order-1" : "lg:order-2",
                  )}
                >
                  <Image
                    src={p.logo}
                    alt={`${p.name} logo`}
                    width={p.logoSize.width}
                    height={p.logoSize.height}
                    sizes="(min-width: 1024px) 400px, 80vw"
                    className="max-h-full w-auto max-w-full object-contain"
                  />
                </div>
                <div className={light ? "lg:order-2" : "lg:order-1"}>
                  <h2 id={id} className={cn("text-h2", light ? "text-ink" : "text-fg")}>
                    {p.name}
                  </h2>
                  <p className={cn("mt-6 max-w-measure text-lead", light ? "text-zinc-500" : "text-fg-muted")}>
                    {p.description}
                  </p>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "mt-8 inline-flex min-h-11 items-center gap-2 font-medium underline-offset-4 hover:underline",
                      light ? "text-accent-text" : "text-accent",
                    )}
                  >
                    {p.domain}
                    <ArrowUpRight aria-hidden className="size-4" strokeWidth={2} />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </Container>
          </section>
        );
      })}

      <section aria-labelledby="partners-closing-title" className="border-t border-border">
        <Container className="py-24 sm:py-32">
          <LineDraw className="mb-12 border-accent" />
          <Reveal>
            <h2 id="partners-closing-title" className="max-w-[26ch] text-h2 text-fg">
              {partnersClosing}
            </h2>
            <p className="mt-10 max-w-measure text-body text-fg-muted">{partnersDisclaimer}</p>
          </Reveal>
        </Container>
      </section>

      <CTABand id="partners-cta" title="Tell us what you need to protect" cta={{ href: "/contact?interest=partnership", label: "Talk to us" }} />
    </>
  );
}
