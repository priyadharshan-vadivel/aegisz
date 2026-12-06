import {
  Hero,
  HomeCta,
  IaacSection,
  Leadership,
  Offerings,
  Overview,
  Principles,
  SandboxTeaser,
  VisionMission,
} from "@/components/sections/home";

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
