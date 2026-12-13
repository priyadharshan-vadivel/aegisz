import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { CTABand } from "@/components/ui/CTABand";
import { servicesHub } from "@/content/services";
import { JsonLd, breadcrumbLd } from "@/lib/ld";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(servicesHub.meta);

/*
 * The services hub, Home's design. The offerings' descriptions and "How we
 * work" are told once, on Home; here each offering is a title that links to
 * its page, and the process links back to Home.
 */
export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Services", path: servicesHub.meta.path },
        ])}
      />

      <section aria-labelledby="services-title" className="flex min-h-[min(80svh,52rem)] flex-col justify-center py-section">
        <Container className="max-w-5xl">
          <h1 id="services-title" className="max-w-[16ch] text-display text-fg">
            {servicesHub.title}
          </h1>
          <p className="mt-8 max-w-measure text-lead text-fg-muted">{servicesHub.overview}</p>
        </Container>
      </section>

      <section aria-labelledby="offerings-title" className="bg-light py-section">
        <Container className="max-w-5xl">
          <h2 id="offerings-title" className="text-label font-semibold text-zinc-500">
            What we do
          </h2>
          <ul className="mt-8">
            {servicesHub.offerings.map((o) => (
              <li key={o.href} className="border-t border-zinc-200 first:border-t-0">
                <Link href={o.href} className="group block py-8">
                  <span className="block max-w-[22ch] text-h2 text-ink group-hover:text-accent-text">{o.title}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/#process" className="mt-10 inline-flex min-h-11 items-center font-semibold text-accent-text underline-offset-4 hover:underline">
            See how we work
          </Link>
        </Container>
      </section>

      <CTABand
        id="services-cta"
        title="Not sure which service fits?"
        body="Tell us the systems and the risk on a short call. We will say whether it is an assessment, consulting, a rollout or a build."
        cta={{ href: "/contact", label: "Book a call" }}
      />
    </>
  );
}
