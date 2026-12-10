"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/*
 * The one observer behind Reveal and Stagger. Mounted once in the layout and
 * re-run on every route. Arms html[data-motion] only when the visitor has not
 * asked for reduced motion, and marks whatever is already on screen first, so
 * nothing flashes out and back in.
 */
export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal],[data-stagger]"));
    for (const el of els) {
      if (el.hasAttribute("data-stagger")) Array.from(el.children).forEach((c, i) => (c as HTMLElement).style.setProperty("--i", String(i)));
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // top < 0: jumped past (anchor, restored scroll), so it counts as seen.
          if (e.isIntersecting || e.boundingClientRect.top < 0) {
            e.target.setAttribute("data-in", "");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    const cut = window.innerHeight * 0.9;
    for (const el of els) {
      if (el.getBoundingClientRect().top < cut) el.setAttribute("data-in", "");
      else io.observe(el);
    }
    root.setAttribute("data-motion", "");
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
