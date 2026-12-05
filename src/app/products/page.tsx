import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { StatusBadge } from "@/components/ui/Badge";
import { ShieldPoster } from "@/components/three/ShieldPoster";
import { Reveal } from "@/components/motion/Reveal";
import { ClosingCta } from "@/components/sections/home";
import { iaac } from "@/content/iaac";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Products",
  description:
    "IAAC evaluates the intent of administrative commands in Linux environments before execution.",
  path: "/products",
});

/*
 * Placeholder until the Products stage rebuilds this page against the profile.
 * The IAAC card used to live in sections/home.tsx; the Home stage rebuilt that
 * file around the new homepage, so the card moved here, its only call site.
 */
export default function ProductsPage() {
  return (
    <>
      <section aria-labelledby="products-title" className="relative isolate overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-1/2 lg:block">
          <ShieldPoster className="h-full w-full" />
        </div>
        <Container className="pt-14 pb-section sm:pt-20">
          <p className="label mb-6">Products</p>
          <h1 id="products-title" className="max-w-[14ch] text-h1 text-fg">
            Our products
          </h1>
          <p className="mt-6 max-w-[44ch] text-lead text-fg-muted">
            Proprietary cybersecurity technologies and hands-on practical platforms, built in India.
          </p>
          <div className="mt-16 max-w-3xl">
            <Reveal>
              <Link
                href={iaac.href}
                className="group grid gap-8 rounded-tile border border-border-strong bg-surface p-6 transition-[border-color,transform] duration-[var(--ae-dur-base)] ease-out-expo hover:-translate-y-0.5 hover:border-fg-subtle sm:p-9 md:grid-cols-[1fr_auto] md:items-end"
              >
                <div>
                  <StatusBadge status={iaac.status} />
                  <h2 className="mt-8 text-h1 text-fg">{iaac.name}</h2>
                  <p className="mt-1 text-lead text-fg-muted">{iaac.fullName}</p>
                  <p className="mt-6 max-w-[48ch] text-fg-muted">
                    IAAC evaluates the intent of administrative commands in Linux environments before execution.
                  </p>
                </div>
                <span className="inline-flex min-h-11 items-center gap-1.5 font-medium text-accent-ink">
                  Explore {iaac.name}{" "}
                  <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </span>
              </Link>
            </Reveal>
            <p className="mt-6 text-fg-subtle">More AegisZ products are in development.</p>
          </div>
        </Container>
      </section>

      <ClosingCta />
    </>
  );
}
