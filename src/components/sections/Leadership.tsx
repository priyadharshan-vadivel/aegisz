import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { company } from "@/content/company";
import { home } from "@/content/home";

/* Name and designation only. Every portrait is a square crop on the same plate. */
export function Leadership() {
  // Full rows on desktop: three across for six people, four across for four.
  const cols = company.leadership.length % 3 === 0 ? "md:grid-cols-3" : "md:grid-cols-4";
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
        <Stagger as="ul" className={`mx-auto mt-20 grid max-w-4xl grid-cols-2 gap-x-6 ${cols}`}>
          {company.leadership.map((p) => (
            <StaggerItem as="li" key={p.name} className="row-span-3 grid grid-rows-subgrid gap-y-0 pb-14 text-center">
              <Image
                src={p.photo}
                alt={`${p.name}, ${p.title}`}
                width={168}
                height={168}
                className="mx-auto aspect-square w-full max-w-42 rounded-media bg-light object-cover"
              />
              <h3 className="mt-5 text-lg leading-tight font-semibold text-fg">{p.name}</h3>
              <p className="mt-0.5 text-sm leading-tight text-fg-muted">{p.title}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
