import { LinkButton } from "@/components/ui/Button";
import { bookingEvents, eventUrl } from "@/content/booking";

/*
 * The public Cal.id events as two full-width ruled rows: title left, the
 * lengths and the action right. Each link opens Cal.id in a new tab.
 */

const chip =
  "inline-flex min-h-11 items-center border-b border-border-strong px-1 font-mono text-sm text-fg transition-colors duration-[var(--ae-dur-fast)] hover:border-accent";

export function BookingCards() {
  return (
    <ul className="border-b border-border-strong">
      {bookingEvents.map((e) => (
        <li
          key={e.id}
          className="grid gap-8 border-t border-border-strong py-10 lg:grid-cols-[5fr_7fr] lg:items-start lg:gap-20"
        >
          <div>
            <h2 id={`book-${e.id}`} className="text-h2 text-fg">
              {e.title}
            </h2>
            <p className="mt-3 max-w-[40ch] text-fg-muted">{e.body}</p>
          </div>
          <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
            <ul aria-label={`${e.title} lengths`} className="flex flex-wrap gap-x-6 gap-y-2">
              {e.durations.map((d) => (
                <li key={d}>
                  <a
                    href={eventUrl(e, d)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${e.title}, ${d} minutes (opens in a new tab)`}
                    className={chip}
                  >
                    {d} min
                  </a>
                </li>
              ))}
            </ul>
            <LinkButton href={eventUrl(e)}>
              Schedule<span className="sr-only"> a {e.title}</span>
            </LinkButton>
          </div>
        </li>
      ))}
    </ul>
  );
}
