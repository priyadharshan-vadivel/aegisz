import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CTABand } from "@/components/ui/CTABand";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LinkButton } from "@/components/ui/Button";
import { NumberedCard } from "@/components/ui/NumberedCard";
import { LineDraw, Stagger, StaggerItem } from "@/components/motion";
import { servicesHub } from "@/content/services";
import { JsonLd, breadcrumbLd } from "@/lib/ld";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(servicesHub.meta);

const [one, two, three, four] = servicesHub.offerings;

/*
 * The services hub: one overview statement, then the profile's four offerings
 * at four different sizes.
 *
 * Deliberately not a four-card grid — Home already shows these four as one, and
 * CLAUDE.md forbids repeating an identical card grid down the site. 01 is an
 * editorial block, 02 and 03 are numbered cards at two widths with 02 dropped
 * down the page, and 04 is a full-width row that leaves /services for
 * /products, because offering 04 is the products area and has no service page.
 *
 * Signature motion: one Stagger walks the four blocks in, and the rule above
 * them draws itself across.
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

      <section aria-labelledby="services-title">
        <Container className="pt-14 pb-20 sm:pt-24 sm:pb-24">
          <h1 id="services-title" className="max-w-[22ch] text-display text-fg">
            {servicesHub.title}
          </h1>
          <p className="mt-8 max-w-measure text-lead text-fg-muted">{servicesHub.overview}</p>
          <div className="mt-10">
            <LinkButton href="/contact" size="lg">
              Talk to us
            </LinkButton>
          </div>
        </Container>
      </section>

      <section aria-labelledby="offerings-title" className="bg-white py-section">
        <Container>
          <Eyebrow tone="light" className="mb-5">
            What we do
          </Eyebrow>
          <h2 id="offerings-title" className="max-w-[24ch] text-h2 text-ink">
            Four core offerings
          </h2>
          <LineDraw className="mt-14 border-zinc-200" />

          <Stagger className="mt-14 grid gap-x-12 gap-y-16 lg:grid-cols-12">
            {/* 01 — the wide one: the offering name at section size. */}
            <StaggerItem className="lg:col-span-7">
              <Link href={one.href} className="group block rounded-sm focus-visible:outline-offset-4">
                <div className="border-t border-zinc-200 pt-7 transition-[transform,border-color] duration-[var(--ae-dur-base)] ease-out-expo group-hover:-translate-y-0.5 group-hover:border-accent group-focus-visible:-translate-y-0.5 group-focus-visible:border-accent motion-reduce:group-hover:translate-y-0 motion-reduce:group-focus-visible:translate-y-0">
                  <p aria-hidden className="font-mono text-[2.5rem] leading-none font-bold tabular-nums text-accent">
                    {one.number}
                  </p>
                  <h3 className="mt-6 max-w-[22ch] text-h2 text-ink">{one.title}</h3>
                  <p className="mt-6 max-w-measure text-lead text-zinc-500">{one.body}</p>
                  <ReadMore />
                </div>
              </Link>
            </StaggerItem>

            {/* 02 — narrow, and dropped down the page so the row is not a pair. */}
            <StaggerItem className="lg:col-span-4 lg:col-start-9 lg:pt-24">
              <Link href={two.href} className="group block rounded-sm focus-visible:outline-offset-4">
                <NumberedCard
                  number={two.number}
                  title={two.title}
                  tone="light"
                  titleAs="h3"
                  interactive
                  body={
                    <>
                      {two.body}
                      <ReadMore />
                    </>
                  }
                />
              </Link>
            </StaggerItem>

            {/* 03 — half width, back at the left margin. */}
            <StaggerItem className="lg:col-span-5">
              <Link href={three.href} className="group block rounded-sm focus-visible:outline-offset-4">
                <NumberedCard
                  number={three.number}
                  title={three.title}
                  tone="light"
                  titleAs="h3"
                  interactive
                  body={
                    <>
                      {three.body}
                      <ReadMore />
                    </>
                  }
                />
              </Link>
            </StaggerItem>

            {/* 04 — the products area. A row, not a card, because it leaves /services. */}
            <StaggerItem className="lg:col-span-12">
              <Link
                href={four.href}
                className="group grid gap-6 rounded-sm border-t border-zinc-200 pt-7 transition-[transform,border-color] duration-[var(--ae-dur-base)] ease-out-expo group-hover:border-accent hover:-translate-y-0.5 hover:border-accent focus-visible:-translate-y-0.5 focus-visible:border-accent focus-visible:outline-offset-4 motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0 lg:grid-cols-[4rem_1fr_auto] lg:items-start lg:gap-12"
              >
                <p aria-hidden className="font-mono text-[2rem] leading-none font-bold tabular-nums text-accent">
                  {four.number}
                </p>
                <div>
                  <h3 className="text-h3 text-ink">{four.title}</h3>
                  <p className="mt-3 max-w-measure text-body text-zinc-500">{four.body}</p>
                </div>
                <span className="inline-flex min-h-11 items-center gap-1.5 font-medium text-accent-text">
                  {servicesHub.productsLink}
                  <ArrowUpRight
                    aria-hidden
                    strokeWidth={2}
                    className="size-4 transition-transform duration-[var(--ae-dur-fast)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </Link>
            </StaggerItem>
          </Stagger>
        </Container>
      </section>

      {/* The /products band's heading, already approved, and no body line: there
          is no closing copy for services in docs/copy.md and none is invented. */}
      <CTABand
        id="services-cta"
        title="Tell us what you need to protect"
        cta={{ href: "/contact", label: "Talk to us" }}
      />
    </>
  );
}

function ReadMore() {
  return (
    <span className="mt-5 flex items-center gap-1.5 font-medium text-ink">
      Read more
      <ArrowUpRight
        aria-hidden
        strokeWidth={2}
        className="size-4 transition-transform duration-[var(--ae-dur-fast)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </span>
  );
}
