import { cn } from "@/lib/cn";

type CardProps = {
  as?: "div" | "article" | "li";
  className?: string;
  interactive?: boolean;
  children: React.ReactNode;
};

/** Rounded tile. Base unit of every bento grid. */
export function Card({ as: Tag = "div", className, interactive, children }: CardProps) {
  return (
    <Tag
      className={cn(
        "rounded-tile border border-border bg-surface p-7 sm:p-8",
        interactive &&
          "transition-colors duration-[var(--ae-dur-fast)] hover:border-border-strong focus-within:border-border-strong",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
