import Image from "next/image";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/motion";
import { LinkedInIcon } from "@/components/brand/LinkedInIcon";
import { company, type Leader } from "@/content/company";
import { home } from "@/content/home";
import { cn } from "@/lib/cn";

/*
 * Leadership, fully data-driven from company.leadership: { name, title, summary,
 * photo?, photoAlt, linkedin? }. The grid adapts to the count: 2 people sit in
 * two wide columns, 3 in three columns from lg, 4 as a 2x2 on tablet and four
 * across from xl. Anyone with no photo gets a monogram plate in brand style.
 */

const GRID: Record<number, string> = {
  1: "grid-cols-1 max-w-xl",
  2: "md:grid-cols-2",
  3: "md:grid-cols-2 lg:grid-cols-3",
  4: "md:grid-cols-2 xl:grid-cols-4",
};

const monogram = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");

function Plate({ person, stacked }: { person: Leader; stacked: boolean }) {
  return (
    <span
      className={cn(
        "relative shrink-0 overflow-hidden rounded-lg border border-accent bg-surface-2",
        stacked ? "aspect-square w-full max-w-48" : "size-28 sm:size-32",
      )}
    >
      {person.photo ? (
        <Image
          src={person.photo}
          alt={person.photoAlt}
          fill
          sizes={stacked ? "192px" : "(min-width: 640px) 128px, 112px"}
          className="object-cover"
        />
      ) : (
        <span
          role="img"
          aria-label={person.photoAlt}
          className="grid size-full place-items-center font-mono text-h3 text-fg-muted"
        >
          <span aria-hidden>{monogram(person.name)}</span>
        </span>
      )}
    </span>
  );
}

export function Leadership({ people = company.leadership }: { people?: Leader[] }) {
  const l = home.leadership;
  const n = Math.min(Math.max(people.length, 1), 4);
  // Two people read best as a side-by-side row (photo beside text); three or
  // four narrow columns stack the photo above the text.
  const stacked = n >= 3;
  return (
    <Section id="leadership" labelledBy="leadership-title">
      <SectionHeading id="leadership-title" eyebrow={l.eyebrow} title={l.title} />
      <Stagger as="ul" className={cn("mt-16 grid gap-x-16 gap-y-14", GRID[n])}>
        {people.map((person) => (
          <StaggerItem as="li" key={person.name}>
            <div
              className={cn(
                "flex gap-7 border-t border-border-strong pt-8",
                stacked ? "flex-col" : "flex-col sm:flex-row sm:gap-8",
              )}
            >
              <Plate person={person} stacked={stacked} />
              <div className="min-w-0">
                <h3 className="text-h3 text-fg">{person.name}</h3>
                <p className="mt-1.5 font-mono text-label uppercase text-accent">{person.title}</p>
                {person.summary && <p className="mt-4 max-w-measure text-body text-fg-muted">{person.summary}</p>}
                {person.linkedin && (
                  <a
                    href={person.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 grid size-11 place-items-center rounded-full border border-border-strong text-fg-muted transition-colors hover:border-accent hover:text-fg"
                  >
                    <LinkedInIcon />
                    <span className="sr-only">{person.name} on LinkedIn (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
