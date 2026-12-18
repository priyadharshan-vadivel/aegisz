import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { company } from "@/content/company";
import { home } from "@/content/home";

/* Name and designation only. Every portrait is a square crop on the same plate. */
/* First track of an incomplete last row, by how many cards it holds. */
const START: Record<number, string> = { 1: "md:col-start-4", 2: "md:col-start-3", 3: "md:col-start-2" };

export function Leadership() {
  // Four across on desktop, two on mobile. The grid has twice as many tracks and every
  // card spans two, so an incomplete last row can start on a later track and sit centred.
  const n = company.leadership.length;
  const rem = n % 4;
  const lastRowStart = n - rem;
  return (
    <section id="team" data-dock-hide aria-labelledby="team-title" className="py-section">
      <Container>
        <h2 id="team-title" className="text-center text-mega text-fg">
          {home.leadership.title}
        </h2>
        {/* Each person spans three subgrid rows (photo, name, title), so names and titles
            line up across a row even when one wraps. The list has no row gap: a subgrid
            inherits it between photo, name and title, so cards are spaced with pb-14 instead. */}
        {/* 168px at most, so the smallest (340px) source stays sharp on 2x screens. */}
        <Stagger as="ul" className="mx-auto mt-20 grid max-w-4xl grid-cols-4 gap-x-6 md:grid-cols-8">
          {company.leadership.map((p, i) => {
            const mobileCentre = n % 2 === 1 && i === n - 1 ? "max-md:col-start-2" : "";
            const deskCentre = i === lastRowStart ? (START[rem] ?? "") : "";
            return (
              <StaggerItem
                as="li"
                key={p.name}
                className={`col-span-2 row-span-3 grid grid-rows-subgrid gap-y-0 pb-14 text-center ${mobileCentre} ${deskCentre}`}
              >
                {p.photo ? (
                  <Image
                    src={p.photo}
                    alt={`${p.name}, ${p.title}`}
                    width={168}
                    height={168}
                    className="mx-auto aspect-square w-full max-w-42 rounded-media bg-light object-cover"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={`${p.name}, ${p.title}`}
                    className="mx-auto flex aspect-square w-full max-w-42 items-center justify-center rounded-media bg-light font-semibold text-ink @container"
                  >
                    <span aria-hidden="true" className="text-[36cqw] leading-none">
                      {p.initials}
                    </span>
                  </div>
                )}
                <h3 className="mt-5 text-lg leading-tight font-semibold text-fg">{p.name}</h3>
                <p className="mt-0.5 text-sm leading-tight text-fg-muted">{p.title}</p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
