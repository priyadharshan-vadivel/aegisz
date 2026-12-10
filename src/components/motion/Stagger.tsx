/*
 * Reveal for a list: one trigger on the container walks its children in, in
 * order. Children are <StaggerItem>. Pure markup; see Reveal and RevealObserver.
 */

type As = "div" | "ul" | "ol";

export function Stagger({
  children,
  as: Tag = "div",
  className,
}: {
  children: React.ReactNode;
  as?: As;
  className?: string;
  /** Kept for older call sites; the CSS stagger starts at once. */
  delay?: number;
}) {
  return (
    <Tag data-stagger="" className={className}>
      {children}
    </Tag>
  );
}

export function StaggerItem({
  children,
  as: Tag = "div",
  className,
}: {
  children: React.ReactNode;
  as?: "div" | "li";
  className?: string;
}) {
  return <Tag className={className}>{children}</Tag>;
}
