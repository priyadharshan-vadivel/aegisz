import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Wordmark } from "@/components/brand/Logo";
import { footerNav, legalNav, site, social } from "@/content/site";

/* Hand-drawn 24px glyphs in currentColor, so they take the footer's text colours. No icon library. */
const socialIcon: Record<(typeof social)[number]["name"], React.ReactNode> = {
  LinkedIn: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="size-5" fill="currentColor">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.05c.53-1 1.84-2.05 3.79-2.05 4.05 0 4.8 2.67 4.8 6.13V21h-4v-4.98c0-1.19-.02-2.72-1.66-2.72-1.66 0-1.91 1.3-1.91 2.63V21h-4V9.75Z" />
    </svg>
  ),
  Instagram: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  ),
};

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
          <li className="-ml-3 flex">
            {social.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`AegisZ on ${s.name} (opens in a new tab)`}
                className="inline-flex size-11 items-center justify-center rounded-sm text-fg-muted transition-colors hover:text-fg"
              >
                {socialIcon[s.name]}
              </a>
            ))}
          </li>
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
        <nav aria-label="Legal" className="flex flex-col gap-x-6 md:flex-row md:items-center">
          <ul className="flex flex-wrap items-center gap-x-6">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center transition-colors hover:text-fg-muted">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="flex min-h-11 items-center">
            Privacy contact:&nbsp;
            <a href={`mailto:${site.email}`} className="transition-colors hover:text-fg-muted">
              {site.email}
            </a>
          </p>
        </nav>
      </Container>
    </footer>
  );
}
