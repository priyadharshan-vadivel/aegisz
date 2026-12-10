"use client";

import { useId, useRef } from "react";
import { X } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";
import { connectOptions } from "@/content/connect";
import { cn } from "@/lib/cn";

/*
 * The "Connect" button (header, closing screen). The trigger is a real link to /contact, so it works with no JS and
 * during SSR; with JS it opens a native <dialog> (showModal gives the focus trap, Esc to close
 * and focus return for free). Each choice is a plain link to /contact?interest=<allow-listed value>.
 */
export function ConnectDialog({ label, className, size = "lg" }: { label: string; className?: string; size?: "sm" | "lg" }) {
  const titleId = useId();
  const ref = useRef<HTMLDialogElement>(null);

  const open = (e: React.MouseEvent) => {
    const d = ref.current;
    if (!d || typeof d.showModal !== "function") return; // fall through to the plain link
    e.preventDefault();
    d.showModal();
    document.body.style.overflow = "hidden";
  };
  const restoreScroll = () => {
    document.body.style.overflow = "";
  };

  return (
    <>
      <a href="/contact" onClick={open} aria-haspopup="dialog" className={buttonClasses("primary", size, className)}>
        {label}
      </a>
      <dialog
        ref={ref}
        aria-labelledby={titleId}
        onClose={restoreScroll}
        // Clicks on the backdrop land on the <dialog> element itself, not on its content.
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
        className={cn(
          "m-auto text-left whitespace-normal w-[min(32rem,calc(100vw-2rem))] max-h-[calc(100svh-2rem)] overflow-y-auto rounded-lg border border-border-strong bg-surface p-0 text-fg",
          "backdrop:bg-black/70",
        )}
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h2 id={titleId} className="text-h3 text-fg">
              How can we help?
            </h2>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="-mr-2 -mt-2 grid size-11 shrink-0 place-items-center rounded-full text-fg-muted hover:text-fg"
            >
              <X className="size-5" aria-hidden />
              <span className="sr-only">Close</span>
            </button>
          </div>
          <p className="mt-2 text-sm text-fg-muted">Choose a topic and we will take you to the contact form.</p>
          <ul className="mt-6 border-t border-border-strong">
            {connectOptions.map((o) => (
              <li key={o.interest} className="border-b border-border-strong">
                <a
                  href={`/contact?interest=${o.interest}`}
                  className="flex min-h-12 items-center py-3 text-[0.9375rem] text-fg transition-colors hover:text-accent"
                >
                  {o.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}
