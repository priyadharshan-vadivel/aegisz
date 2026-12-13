import { Container } from "@/components/ui/Container";
import { ServiceDetail } from "@/components/sections/ServiceDetail";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { consulting, servicePage } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

const page = servicePage("/services/consulting");

export const metadata = pageMetadata({ ...page.meta, path: page.path });

export default function ConsultingPage() {
  return (
    <ServiceDetail page={page}>
      <section aria-labelledby="consulting-areas-title" className="py-section">
        <Container className="max-w-5xl">
          <h2 id="consulting-areas-title" className="max-w-[22ch] text-mega text-fg">
            {consulting.heading}
          </h2>
          <Stagger as="ul" className="mt-16 space-y-10">
            {consulting.areas.map((a) => (
              <StaggerItem as="li" key={a} className="max-w-[40ch] text-h3 text-fg">
                {a}
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>
    </ServiceDetail>
  );
}
