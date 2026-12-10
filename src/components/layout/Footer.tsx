import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Wordmark } from "@/components/brand/Logo";
import { companyLinkedIn, footerNav, legalNav, site } from "@/content/site";

const linkCls = "inline-flex min-h-11 items-center text-fg-muted transition-colors hover:text-fg";

/* Logo and line, the four main links, how to reach us, then one legal row. Nothing the header does not already say twice. */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:gap-16">
        <div className="max-w-sm">
          <Link href="/" className="inline-flex min-h-11 items-center rounded-sm" aria-label="AegisZ home">
            <Wordmark />
          </Link>
          <p className="mt-3 text-sm text-fg-subtle">{site.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="text-[0.9375rem]">
            {footerNav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={linkCls}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="text-[0.9375rem]" aria-label="Contact details">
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
          <li className="flex min-h-11 items-center text-fg-muted">{site.location}</li>
          {companyLinkedIn && (
            <li>
              <a href={companyLinkedIn} target="_blank" rel="noopener noreferrer" className={linkCls}>
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          )}
        </ul>
      </Container>

      <Container className="flex flex-col gap-2 border-t border-border py-6 text-sm text-fg-subtle md:flex-row md:items-center md:justify-between">
        <p>
          © {year} {site.name}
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
