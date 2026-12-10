"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { ConnectDialog } from "@/components/sections/ConnectDialog";
import { Wordmark } from "@/components/brand/Logo";
import { mainNav } from "@/content/site";
import { cn } from "@/lib/cn";
import { MobileMenu } from "./MobileMenu";

export function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      // Clear over the hero; once scrolled, a solid translucent bar. No backdrop blur: it costs frames.
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color] duration-[var(--ae-dur-base)] ease-out-expo",
        scrolled ? "border-border bg-bg/92" : "border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-header items-center justify-between gap-4">
        <Link href="/" className="flex items-center rounded-sm" aria-label="AegisZ home">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  {/* Plain anchor on purpose: top-level nav is a full page load, so it cannot be
                      stalled by a failed client-router/RSC fetch on a CDN or preview deployment. */}
                  <a
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-pill px-3 py-1.5 text-[0.8125rem] transition-colors duration-[var(--ae-dur-fast)] hover:text-fg",
                      active ? "text-fg" : "text-fg-muted",
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <ConnectDialog label="Connect" size="sm" />
          <MobileMenu pathname={pathname} />
        </div>
      </Container>
    </header>
  );
}
