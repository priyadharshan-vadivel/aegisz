import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { buttonClasses } from "@/components/ui/Button";
import { booking } from "@/content/booking";
import { partners, partnersDisclaimer } from "@/content/company";
import { JsonLd, breadcrumbLd } from "@/lib/ld";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Strategic Relationships and Partnerships",
  description:
    "AegisZ works with Dedcell Security on technical research and offensive security collaboration, supporting security assessment and technical validation.",
  path: "/partnerships",
});

const call = booking("partnership");

/*
 * Profile wording, verbatim. A strategic relationship, not a channel: no
 * programme, reseller or distributor language, and no commercial terms. Why
 * AegisZ works with global vendors is told once, on Home; this page links there.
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

      <section aria-labelledby="partners-title" className="py-section">
        <Container className="max-w-5xl">
          <h1 id="partners-title" className="text-display text-fg">
            Partnerships
          </h1>
          <p className="mt-8 max-w-measure text-lead text-fg-muted">
            How we work with global vendors is on{" "}
            <Link href="/#why" className="text-accent underline-offset-4 hover:underline">
              our homepage
            </Link>
            . Here is who we work with today.
          </p>
        </Container>
      </section>

      {partners.map((p) => (
        <section key={p.name} aria-labelledby="partner-title" className="bg-light py-section">
          <Container className="grid max-w-5xl items-center gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-20">
            <Image
              src={p.logo}
              alt={`${p.name} logo`}
              width={p.logoSize.width}
              height={p.logoSize.height}
              className="mx-auto w-full max-w-60 rounded-media bg-white"
            />
            <div>
              <h2 id="partner-title" className="text-mega text-ink">
                {p.name}
              </h2>
              <p className="mt-6 max-w-measure text-lead text-zinc-500">{p.description}</p>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-11 items-center font-semibold text-accent-text underline-offset-4 hover:underline"
              >
                {p.domain}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </Container>
        </section>
      ))}

      <section aria-labelledby="partners-cta-title" className="py-section text-center">
        <Container className="max-w-4xl">
          <h2 id="partners-cta-title" className="text-mega text-fg">
            {call.title}
          </h2>
          <p className="mx-auto mt-6 max-w-measure text-lead text-fg-muted">{call.body}</p>
          <a
            href={call.url}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses("primary", "lg", "mt-10")}
          >
            Book a partnership call<span className="sr-only"> (opens Cal ID in a new tab)</span>
          </a>
          <p className="mx-auto mt-16 max-w-measure text-sm text-fg-subtle">{partnersDisclaimer}</p>
        </Container>
      </section>
    </>
  );
}
