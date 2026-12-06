import {
  Hero,
  HomeCta,
  IaacSection,
  Offerings,
  Overview,
  Principles,
  SandboxTeaser,
  VisionMission,
} from "@/components/sections/home";
import { Leadership } from "@/components/sections/Leadership";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: { absolute: `${site.name} | Cybersecurity Products & Solutions in India` },
  description:
    "AegisZ is an Indian cybersecurity company building proprietary security products, enterprise security solutions and custom security engineering.",
  path: "/",
});

// TODO: customer proof (logos, case studies or quotes) once approved for publication. Do not invent.
export default function HomePage() {
  return (
    <>
      <Hero />
      {/* Vision and Mission sit directly under the hero, then Why AegisZ leads
          into the three pillars. The rest keeps its established order. */}
      <VisionMission />
      <Overview />
      <Offerings />
      <IaacSection />
      <SandboxTeaser />
      <Principles />
      <Leadership />
      <HomeCta />
    </>
  );
}
