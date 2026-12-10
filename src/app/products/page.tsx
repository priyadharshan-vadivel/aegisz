import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CTABand } from "@/components/ui/CTABand";
import { Stagger, StaggerItem } from "@/components/motion";
import { iaac } from "@/content/iaac";
import { sandbox } from "@/content/sandbox";
import { demoCta } from "@/content/site";
import { JsonLd, breadcrumbLd } from "@/lib/ld";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  // The plan's row, minus the brand: the layout template appends " · AegisZ".
  title: "Cybersecurity Products Built in India",
  description:
    "AegisZ IAAC and the AegisZ Practical Cyber Sandbox: proprietary products for Linux protection and hands-on defender training.",
  path: "/products",
});

/*
 * The products hub: two products, two cards, nothing else. The Sandbox card
 * carries "Prototype available" and never an availability or purchase claim.
 */
const products = [
  {
    name: iaac.name,
    full: iaac.fullName,
    body: iaac.oneLiner,
    href: iaac.href,
    label: null,
    link: `Explore ${iaac.name}`,
  },
  {
    name: sandbox.shortName,
    full: sandbox.subtitle,
    body: sandbox.oneLiner,
    href: sandbox.href,
    label: sandbox.label,
    link: `See the ${sandbox.shortName}`,
  },
];

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Products", path: "/products" }])} />
      <section aria-labelledby="products-title" className="overflow-hidden">
        <Container className="pt-14 pb-20 sm:pt-24 sm:pb-24">
          <h1 id="products-title" className="max-w-[20ch] text-display text-fg">
            Two products, built in India
          </h1>
          <p className="mt-8 max-w-[44ch] text-lead text-fg-muted">
            Proprietary cybersecurity technologies and hands-on practical platforms.
          </p>
        </Container>
      </section>

      <section aria-label="AegisZ products" className="border-t border-border">
        {/* The last row already closes with a hairline, so the section stops there
            rather than leaving a dead band above the CTA. */}
        <Container className="pb-24 sm:pb-28">
          {/* Signature motion: the two rows walk in as one sequence, and the
              row lifts under the pointer with an orange edge. */}
          <Stagger as="ul">
            {products.map((p) => (
              <StaggerItem as="li" key={p.name}>
                <Link
                  href={p.href}
                  className="group grid gap-8 border-b border-border py-14 transition-[transform,border-color] duration-[var(--ae-dur-base)] ease-out-expo hover:-translate-y-0.5 hover:border-accent focus-visible:-translate-y-0.5 focus-visible:border-accent motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0 lg:grid-cols-[6fr_5fr] lg:items-end lg:gap-20"
                >
                  <div>
                    <h2 className="text-display text-fg">{p.name}</h2>
                    <p className="mt-3 text-lead text-fg-muted">{p.full}</p>
                  </div>
                  <div className="flex flex-col items-start gap-6">
                    {p.label && <p className="font-mono text-label uppercase text-accent">{p.label}</p>}
                    <p className="max-w-measure text-body text-fg-muted">{p.body}</p>
                    <span className="inline-flex min-h-11 items-center gap-1.5 font-medium text-accent">
                      {p.link}
                      <ArrowUpRight
                        aria-hidden
                        strokeWidth={2}
                        className="size-4 transition-transform duration-[var(--ae-dur-fast)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <CTABand
        tone="light"
        id="products-cta"
        title="Tell us what you need to protect"
        body="We'll show you how IAAC works in your environment, or get you into the Sandbox prototype."
        cta={{ href: demoCta.href, label: "Book a demo" }}
        secondary={{ href: "/contact", label: "Talk to us" }}
      />
    </>
  );
}
