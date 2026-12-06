import {
  Hero,
  HomeCta,
  IaacSection,
  Leadership,
  Offerings,
  Overview,
  Principles,
  SandboxTeaser,
} from "@/components/sections/home";

// TODO: customer proof (logos, case studies or quotes) once approved for publication. Do not invent.
export default function HomePage() {
  return (
    <>
      <Hero />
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
