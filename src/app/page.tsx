import { Closing, Hero, HowWeWork, Offerings, Principles, VisionMission, WhyAegisZ } from "@/components/sections/home";
import { Leadership } from "@/components/sections/Leadership";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: { absolute: `${site.name} | Cybersecurity Products & Solutions in India` },
  description:
    "AegisZ is an Indian cybersecurity company building proprietary security products, enterprise security solutions and custom security engineering.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <VisionMission />
      <WhyAegisZ />
      <HowWeWork />
      <Offerings />
      <Principles />
      <Leadership />
      <Closing />
    </>
  );
}
