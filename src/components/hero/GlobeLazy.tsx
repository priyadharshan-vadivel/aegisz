"use client";

import { useEffect, useState, type ComponentType } from "react";
import { cn } from "@/lib/cn";

/*
 * Holds the globe's square box from the first paint (so nothing shifts) and
 * loads the canvas code only once the page has loaded and the main thread is
 * idle. The headline and button never wait for it.
 */
export function GlobeLazy({ className }: { className?: string }) {
  const [Globe, setGlobe] = useState<ComponentType<{ className?: string }> | null>(null);
  useEffect(() => {
    let cancelled = false;
    let idle = 0;
    const load = () => {
      const run = () => import("./HeroGlobe").then((m) => !cancelled && setGlobe(() => m.HeroGlobe));
      idle = typeof window.requestIdleCallback === "function" ? window.requestIdleCallback(run, { timeout: 2500 }) : Number(setTimeout(run, 600));
    };
    if (document.readyState === "complete") load();
    else window.addEventListener("load", load, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", load);
      if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle);
      clearTimeout(idle);
    };
  }, []);
  return (
    <div aria-hidden className={cn("aspect-square", className)}>
      {Globe && <Globe className="w-full animate-[fade-in_1.2s_ease-out]" />}
    </div>
  );
}
