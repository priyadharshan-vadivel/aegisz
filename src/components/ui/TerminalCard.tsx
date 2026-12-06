"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { VerdictPill } from "./VerdictPill";
import type { Tone } from "./tone";
import { terminalDemo, type Verdict } from "@/content/iaac";
import { judge, suggestions } from "@/content/simulator";
import { spring } from "@/styles/motion";
import { cn } from "@/lib/cn";

/*
 * The profile's IAAC terminal card: a black rounded panel with three window
 * dots, JetBrains Mono commands and a verdict pill per line. It is always a dark
 * panel, on dark and white sections alike, so it sets its own colours rather
 * than inheriting the section's.
 *
 * One component, three modes — this replaces the old Terminal and
 * BreakItTerminal, which were the same card twice:
 *   demo         types the scripted transcript on a loop
 *   still        the finished transcript, no animation (for tiles)
 *   interactive  the visitor types a command and gets a simulated verdict
 */

type Mode = "demo" | "still" | "interactive";

const TYPE_MS = 42;
const VERDICT_DELAY_MS = 420;
const LIVE_MS = 1100;
const HOLD_MS = 1500;
const RESET_MS = 3000;
const MAX_LINES = 4;

type DemoLine = { cmd: string; typed: number; verdict?: Verdict; reason: string };

const finished: DemoLine[] = terminalDemo.map((t) => ({
  cmd: t.cmd,
  typed: t.cmd.length,
  verdict: t.verdict,
  reason: t.reason,
}));

/** Window chrome shared by every mode. */
function Chrome({ caption }: { caption: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-border px-4 py-3">
      <span aria-hidden className="size-2.5 rounded-full bg-border-strong" />
      <span aria-hidden className="size-2.5 rounded-full bg-border-strong" />
      <span aria-hidden className="size-2.5 rounded-full bg-border-strong" />
      {/* fg-muted, not fg-subtle: #71717A on the terminal surface is 3.9:1, under AA. */}
      <span className="ml-2 truncate font-mono text-[0.75rem] text-fg-muted">{caption}</span>
    </div>
  );
}

function Panel({
  children,
  className,
  ref,
}: {
  children: React.ReactNode;
  className?: string;
  ref?: React.Ref<HTMLDivElement>;
}) {
  return (
    <div
      ref={ref}
      className={cn(
        "overflow-hidden rounded-lg border border-border-strong bg-surface text-left shadow-tile",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** One `# command` / `iaac → VERDICT reason` pair. */
function Line({
  cmd,
  verdict,
  reason,
  live,
  caret,
}: {
  cmd: string;
  verdict?: Verdict;
  reason?: string;
  live?: boolean;
  caret?: boolean;
}) {
  return (
    <>
      <div className="flex gap-2.5">
        <span aria-hidden className="shrink-0 text-fg-subtle">
          #
        </span>
        <span className="min-w-0 break-all text-fg">
          {cmd}
          {caret && (
            <span className="ml-px inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-accent [animation:caret_1s_steps(1)_infinite]" />
          )}
        </span>
      </div>
      {verdict && (
        <div className="mt-2 flex flex-wrap items-center gap-2.5 pl-5">
          <span aria-hidden className="text-fg-subtle">
            iaac →
          </span>
          <motion.span initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={spring} className="inline-flex">
            <VerdictPill verdict={verdict} live={live} />
          </motion.span>
          <span className="text-fg-muted">{reason}</span>
        </div>
      )}
    </>
  );
}

/* ---------------- demo / still ---------------- */

function Transcript({ still, caption, className }: { still: boolean; caption: string; className?: string }) {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  // The transcript loops for as long as the page is open, so it only runs while
  // it is actually on screen. Starts true so the server and the first client
  // render agree.
  const [onScreen, setOnScreen] = useState(true);
  const animate = !still && !reduce && onScreen;
  const [lines, setLines] = useState<DemoLine[]>([]);
  const [live, setLive] = useState<number | null>(null);

  useEffect(() => {
    const el = panelRef.current;
    if (still || !el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { rootMargin: "120px" });
    io.observe(el);
    return () => io.disconnect();
  }, [still]);

  useEffect(() => {
    if (!animate) return;
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wait = (ms: number) => new Promise<void>((r) => timers.push(setTimeout(r, ms)));
    const patchLast = (p: Partial<DemoLine>) =>
      setLines((prev) => prev.map((l, i) => (i === prev.length - 1 ? { ...l, ...p } : l)));

    async function run() {
      while (!cancelled) {
        setLines([]);
        for (const [idx, item] of terminalDemo.entries()) {
          setLines((prev) => [...prev, { cmd: item.cmd, typed: 0, reason: item.reason }]);
          for (let i = 1; i <= item.cmd.length; i++) {
            await wait(TYPE_MS);
            if (cancelled) return;
            patchLast({ typed: i });
          }
          await wait(VERDICT_DELAY_MS);
          if (cancelled) return;
          patchLast({ verdict: item.verdict });
          setLive(idx);
          await wait(LIVE_MS);
          if (cancelled) return;
          setLive(null);
          await wait(Math.max(HOLD_MS - LIVE_MS, 0));
        }
        await wait(RESET_MS);
      }
    }
    run();
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [animate]);

  // Server render, no-JS, still and reduced motion all show the finished transcript.
  const shown = !animate || lines.length === 0 ? finished : lines;

  return (
    <Panel ref={panelRef} className={className}>
      <Chrome caption={caption} />

      {/* Screen readers get the transcript as plain text; the animated copy is decorative. */}
      <ul className="sr-only">
        {terminalDemo.map((t) => (
          <li key={t.cmd}>
            Command {t.cmd}: {t.verdict}. {t.reason}.
          </li>
        ))}
      </ul>

      <div
        aria-hidden
        className={cn(
          "space-y-5 font-mono leading-relaxed",
          still ? "p-5 text-[0.75rem]" : "min-h-[17rem] p-5 text-[0.8125rem] sm:p-7 sm:text-[0.9375rem]",
        )}
      >
        {shown.map((l, i) => (
          <div key={l.cmd}>
            <Line
              cmd={l.cmd.slice(0, l.typed)}
              verdict={l.verdict}
              reason={l.reason}
              live={live === i}
              caret={animate && (l.typed < l.cmd.length || (!l.verdict && i === shown.length - 1))}
            />
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* ---------------- interactive ---------------- */

type Entry = { id: number; cmd: string; verdict: Verdict; reason: string };

function Interactive({ caption, tone, className }: { caption: string; tone: Tone; className?: string }) {
  const [value, setValue] = useState("");
  const [log, setLog] = useState<Entry[]>([]);
  const [live, setLive] = useState<number | null>(null);
  const seq = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const latest = log[log.length - 1];
  // Everything below the panel sits on the section's surface, not on the black card.
  const dark = tone === "dark";

  useEffect(() => {
    if (live === null) return;
    const t = setTimeout(() => setLive(null), LIVE_MS);
    return () => clearTimeout(t);
  }, [live]);

  function run(cmd: string) {
    const j = judge(cmd);
    if (!j) return;
    const id = ++seq.current;
    setLog((prev) => [...prev, { ...j, id, cmd: cmd.trim() }].slice(-MAX_LINES));
    setLive(id);
    setValue("");
  }

  return (
    <div className={className}>
      <Panel>
        <Chrome caption={caption} />

        <div className="flex min-h-[15rem] flex-col justify-end gap-4 p-5 font-mono text-[0.8125rem] leading-relaxed sm:p-7 sm:text-[0.9375rem]">
          {log.length === 0 && (
            <p className="text-fg-subtle">
              Type any Linux command, or pick one below. We&apos;ll show what IAAC would decide.
            </p>
          )}
          <AnimatePresence initial={false}>
            {log.map((e) => (
              <motion.div key={e.id} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <Line cmd={e.cmd} verdict={e.verdict} reason={e.reason} live={live === e.id} />
              </motion.div>
            ))}
          </AnimatePresence>

          <form
            onSubmit={(ev) => {
              ev.preventDefault();
              run(value);
            }}
            className="flex items-center gap-2.5 border-t border-border pt-4"
          >
            <label htmlFor={inputId} className="sr-only">
              Command to test
            </label>
            <span aria-hidden className="text-accent-ink">
              #
            </span>
            <input
              ref={inputRef}
              id={inputId}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              maxLength={200}
              placeholder="rm -rf /"
              className="min-w-0 flex-1 bg-transparent text-fg caret-accent outline-none placeholder:text-fg-subtle focus-visible:outline-none"
            />
            <button
              type="submit"
              className="rounded-sm border border-border-strong px-2.5 py-1 text-[0.75rem] text-fg-muted transition-colors hover:border-fg-subtle hover:text-fg"
            >
              Run
            </button>
          </form>
        </div>
      </Panel>

      <div className="mt-5">
        <p
          id={`${inputId}-try`}
          className={cn("font-mono text-label uppercase", dark ? "text-fg-subtle" : "text-zinc-500")}
        >
          Try one
        </p>
        <ul aria-labelledby={`${inputId}-try`} className="mt-3 flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <li key={s}>
              <button
                type="button"
                onClick={() => {
                  run(s);
                  inputRef.current?.focus();
                }}
                className={cn(
                  "rounded-pill border px-3.5 py-1.5 font-mono text-[0.75rem] transition-colors",
                  dark
                    ? "border-border-strong text-fg hover:border-fg-subtle hover:bg-surface-2"
                    : "border-zinc-200 text-ink hover:border-zinc-500 hover:bg-zinc-100",
                )}
              >
                {s}
              </button>
            </li>
          ))}
        </ul>
        <p className={cn("mt-5 text-sm", dark ? "text-fg-subtle" : "text-zinc-500")}>
          <span className={cn("font-semibold", dark ? "text-fg-muted" : "text-ink")}>This is a simulation.</span> The real
          IAAC evaluates the intent of each command before it runs. Nothing you type is executed or sent anywhere.
        </p>
      </div>

      {/* Screen-reader announcement of the latest verdict */}
      <p aria-live="polite" className="sr-only">
        {latest ? `${latest.cmd}: ${latest.verdict}. ${latest.reason}.` : ""}
      </p>
    </div>
  );
}

/* ---------------- entry point ---------------- */

export function TerminalCard({
  mode = "demo",
  caption,
  tone = "dark",
  className,
}: {
  mode?: Mode;
  caption?: string;
  /**
   * The card itself is always a dark panel. This is for the bits that sit
   * outside it — only `interactive` has any.
   */
  tone?: Tone;
  className?: string;
}) {
  if (mode === "interactive") {
    return <Interactive caption={caption ?? "try-to-break-it — IAAC simulation"} tone={tone} className={className} />;
  }
  return <Transcript still={mode === "still"} caption={caption ?? "root@prod-01 — IAAC enforcing"} className={className} />;
}
