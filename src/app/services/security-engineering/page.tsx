import { Container } from "@/components/ui/Container";
import { ServiceDetail } from "@/components/sections/ServiceDetail";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { designServices, servicePage } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

const page = servicePage("/services/security-engineering");

export const metadata = pageMetadata({ ...page.meta, path: page.path });

/* Offering 03 keeps the old /design-services copy: the summary and the engagements. */
export default function SecurityEngineeringPage() {
  return (
    <ServiceDetail page={page}>
      <section aria-labelledby="se-what-title" className="py-section">
        <Container className="max-w-5xl">
          <h2 id="se-what-title" className="max-w-[22ch] text-mega text-fg">
            Security products engineered to your requirement
          </h2>
          <p className="mt-8 max-w-measure text-lead text-fg-muted">{designServices.summary}</p>
          <Stagger as="ul" className="mt-16 space-y-10">
            {designServices.engagements.map((e) => (
              <StaggerItem as="li" key={e} className="max-w-[40ch] text-h3 text-fg">
                {e}
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>
    </ServiceDetail>
  );
}
