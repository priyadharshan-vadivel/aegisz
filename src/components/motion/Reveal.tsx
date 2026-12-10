import type { CSSProperties } from "react";

type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  /** Ignored; kept for older call sites (the CSS rise is fixed). */
  y?: number;
  as?: "div" | "li";
  className?: string;
};

/**
 * Fades content up once when it scrolls into view. Pure markup: RevealObserver
 * (mounted once in the layout) flips data-in, and CSS in globals.css does the
 * motion. The server HTML is the finished, visible page; nothing hides until
 * the observer arms, and it never arms under reduced motion.
 */
export function Reveal({ children, delay = 0, as: Tag = "div", className }: RevealProps) {
  return (
    <Tag data-reveal="" className={className} style={delay ? ({ "--reveal-delay": `${delay}s` } as CSSProperties) : undefined}>
      {children}
    </Tag>
  );
}
