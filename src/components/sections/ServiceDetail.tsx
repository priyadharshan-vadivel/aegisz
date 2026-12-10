import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ConnectDialog } from "@/components/sections/ConnectDialog";
import type { ServicePage } from "@/content/services";
import { JsonLd, breadcrumbLd, serviceLd } from "@/lib/ld";

/*
 * One service page, Home's design: the offering's name, the pillar it sits
 * under, optional detail, then Connect. The offering's one-line description and
 * "How we work" live on Home, so this page links there rather than repeat them.
 */
export function ServiceDetail({ page, children }: { page: ServicePage; children?: React.ReactNode }) {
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

      <section aria-labelledby="service-title" className="flex min-h-[min(80svh,52rem)] flex-col justify-center py-section">
        <Container className="max-w-5xl">
          <h1 id="service-title" className="max-w-[18ch] text-display text-fg">
            {page.offering.title}
          </h1>
          <p className="mt-8 max-w-measure text-lead text-fg-muted">{page.pillar.body}</p>
          <Link href="/#process" className="mt-8 inline-flex min-h-11 items-center font-semibold text-accent underline-offset-4 hover:underline">
            See how we work
          </Link>
        </Container>
      </section>

      {children}

      <section aria-labelledby="service-cta-title" className="bg-light py-section text-center">
        <Container className="max-w-4xl">
          <h2 id="service-cta-title" className="text-mega text-ink">
            Tell us what you need to protect
          </h2>
          <div className="mt-10">
            <ConnectDialog label="Connect" />
          </div>
        </Container>
      </section>
    </>
  );
}
