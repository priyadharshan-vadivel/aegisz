import { cn } from "@/lib/cn";
import type { Tone } from "./tone";

type EyebrowProps = {
  tone?: Tone;
  as?: "p" | "span" | "div";
  id?: string;
  className?: string;
  children: React.ReactNode;
};

/** A quiet section label: sentence case, no ornament. Home does not use it. */
export function Eyebrow({ tone = "dark", as: Tag = "p", id, className, children }: EyebrowProps) {
  return (
    <Tag id={id} className={cn("text-label font-semibold", tone === "dark" ? "text-accent" : "text-accent-text", className)}>
      {children}
    </Tag>
  );
}
