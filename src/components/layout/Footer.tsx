import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Wordmark } from "@/components/brand/Logo";
import { companyLinkedIn, footerNav, legalNav, site } from "@/content/site";

const linkCls = "inline-flex min-h-11 items-center text-fg-muted transition-colors hover:text-fg";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg">
      <Container className="grid gap-12 py-14 md:grid-cols-[1.2fr_1fr_1fr] md:gap-16 lg:gap-24">
        <div className="max-w-sm">
          <Link href="/" className="inline-flex min-h-11 items-center rounded-sm" aria-label="AegisZ home">
            <Wordmark />
          </Link>
          <p className="mt-3 text-sm text-fg-subtle">{site.tagline}</p>
        </div>

        <nav aria-labelledby="footer-nav-title">
          <h2 id="footer-nav-title" className="text-sm font-medium text-fg-subtle">
            Site
          </h2>
          <ul className="mt-2 grid grid-cols-2 gap-x-8 text-[0.9375rem] sm:grid-cols-1">
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkCls}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-medium text-fg-subtle">Contact</h2>
          <ul className="mt-2 text-[0.9375rem]">
            <li>
              <a href={`mailto:${site.email}`} className={linkCls}>
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className={linkCls}>
                {site.phone}
              </a>
            </li>
            <li className="inline-flex min-h-11 items-center text-fg-muted">{site.location}</li>
            {companyLinkedIn && (
              <li>
                <a href={companyLinkedIn} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            )}
          </ul>
        </div>
      </Container>

      <Container className="flex flex-col gap-2 border-t border-border py-6 text-sm text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {site.name}. Built in India.
          {process.env.NEXT_PUBLIC_BUILD_MARKER && (
            <span className="ml-3 font-mono text-xs" data-build-marker>
              Preview build {process.env.NEXT_PUBLIC_BUILD_MARKER}
            </span>
          )}
        </p>
        <nav aria-label="Legal">
          <ul className="flex flex-wrap items-center gap-x-6">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center transition-colors hover:text-fg-muted">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
