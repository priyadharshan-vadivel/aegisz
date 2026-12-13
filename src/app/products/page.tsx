import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { CTABand } from "@/components/ui/CTABand";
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
            Cybersecurity products built in India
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
          <ul>
            {products.map((p) => (
              <li key={p.name}>
                <Link
                  href={p.href}
                  className="group grid gap-8 border-b border-border py-14 transition-colors duration-[var(--ae-dur-fast)] hover:border-fg-subtle focus-visible:border-fg-subtle lg:grid-cols-[6fr_5fr] lg:items-end lg:gap-20"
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
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CTABand
        tone="light"
        id="products-cta"
        title="See IAAC run, or try the Sandbox"
        body="Book an IAAC demo, or ask for early access to the Sandbox prototype."
        cta={{ href: demoCta.href, label: "Book a demo" }}
        secondary={{ href: "/contact", label: "Talk to us" }}
      />
    </>
  );
}
