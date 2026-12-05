import { cn } from "@/lib/cn";

// Only released products get a badge; unreleased ones aren't shown at all.
export type ProductStatus = "available";

const statusLabel: Record<ProductStatus, string> = {
  available: "Available",
};

export function StatusBadge({ status, className }: { status: ProductStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-pill border border-border-strong px-2.5 py-1 font-mono text-[0.6875rem] font-medium tracking-[0.12em] uppercase text-fg",
        className,
      )}
    >
      <span aria-hidden className={cn("size-1.5 rounded-full", status === "available" ? "bg-allow" : "bg-fg-subtle")} />
      {statusLabel[status]}
    </span>
  );
}
