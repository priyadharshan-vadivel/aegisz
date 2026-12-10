import { bookingEvents } from "@/content/booking";
import { cn } from "@/lib/cn";

/*
 * The four Cal ID events as ruled rows: title, one line, and the whole row is
 * the link (new tab). `compact` is the Connect dialog's size.
 */
export function BookingCards({ compact = false, headingLevel = "h2" }: { compact?: boolean; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <ul className={cn("border-b", compact ? "border-border-strong" : "border-border")}>
      {bookingEvents.map((e) => (
        <li key={e.id} className={cn("border-t", compact ? "border-border-strong" : "border-border")}>
          <a
            href={e.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn("group block", compact ? "py-4" : "py-8 sm:py-10")}
          >
            <H className={cn("font-semibold text-fg group-hover:text-accent", compact ? "text-base" : "text-h3")}>
              {e.title}
              <span className="sr-only"> (opens Cal ID in a new tab)</span>
            </H>
            <p className={cn("mt-1.5 max-w-[52ch] text-fg-muted", compact ? "text-sm" : "text-body")}>{e.body}</p>
            {!compact && (
              <span className="mt-4 inline-block font-semibold text-accent underline-offset-4 group-hover:underline">Book a call</span>
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}
