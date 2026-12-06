import { ArrowLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CTABand } from "@/components/ui/CTABand";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { VideoSlot } from "@/components/sections/VideoSlot";
import { visionVideo } from "@/content/video";
import { Leadership } from "@/components/sections/Leadership";
import { LineDraw, Reveal, WordReveal } from "@/components/motion";
import { company } from "@/content/company";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { JsonLd, breadcrumbLd } from "@/lib/ld";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About AegisZ: Indian Cybersecurity Company",
  description:
    "AegisZ is an Indian cybersecurity technology and solutions company focused on protecting digital infrastructure. Our vision, mission and principles.",
  path: "/about",
});

const [lead, ...rest] = company.overview;

/*
 * Every sentence here is the profile's own wording (docs/copy.md). The page is
 * built as five different shapes so it does not read as one template: a dense
 * two-column overview, a full-bleed statement, ruled spec-sheet principles on
 * white, the data-driven Leadership, and a closing line. Signature motion: the
 * mission brightens word by word as it passes (WordReveal, dark surface only).
 */
export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      {/* Dense: heading left, overview right */}
      <section aria-labelledby="about-title">
        <Container className="pt-14 pb-20 sm:pt-24 sm:pb-28">
          <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
            <div>
              <Eyebrow className="mb-6">Company overview</Eyebrow>
              <h1 id="about-title" className="text-display text-fg">
                About AegisZ
              </h1>
            </div>
            <div className="lg:pt-10">
              <p className="text-h3 text-fg">{lead}</p>
              <div className="mt-10 space-y-5 border-t border-border-strong pt-8 text-body text-fg-muted">
                {rest.map((line) => (
                  <p key={line} className="max-w-measure">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Airy, full-bleed: the vision as one scroll-lit statement, the mission under it */}
      <section aria-labelledby="about-vision-title" className="border-y border-border bg-surface py-section">
        <Container>
          <Eyebrow className="mb-8">Our vision</Eyebrow>
          <WordReveal id="about-vision-title" text={company.vision} className="max-w-[30ch] text-statement" />
          <div className="mt-24 grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-20">
            <p className="label text-fg-muted">Our mission</p>
            <div>
              <p className="max-w-[42ch] text-h3 text-fg">{company.mission}</p>
              <ArrowLink href="/#vision-mission" className="mt-8">
                See both on the home page
              </ArrowLink>
            </div>
          </div>
          {visionVideo && (
            <div className="mt-16">
              <VideoSlot />
            </div>
          )}
        </Container>
      </section>

      {/* White, ruled spec sheet: name left, sentence right */}
      <section aria-labelledby="about-principles-title" className="bg-white py-section">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
            <div>
              <Eyebrow tone="light" className="mb-6">
                {home.principles.eyebrow}
              </Eyebrow>
              <h2 id="about-principles-title" className="max-w-[14ch] text-h2 text-ink">
                {home.principles.title}
              </h2>
            </div>
            <ul>
              {home.principles.items.map((item) => (
                <li key={item.title} className="border-t border-zinc-200 py-7 sm:grid sm:grid-cols-[2fr_3fr] sm:gap-10">
                  <h3 className="text-h3 text-ink">{item.title}</h3>
                  <p className="mt-2 text-body text-zinc-500 sm:mt-0">{item.body}</p>
                </li>
              ))}
              <li aria-hidden className="border-t border-zinc-200" />
            </ul>
          </div>
        </Container>
      </section>

      <Leadership />

      {/* Closing line */}
      <section aria-labelledby="about-built-title" className="border-t border-border">
        <Container className="py-24 sm:py-32">
          <LineDraw className="mb-12 border-accent" />
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
              <h2 id="about-built-title" className="text-statement text-fg">
                Built in India
              </h2>
              <p className="font-mono text-label uppercase text-fg-muted">{site.location}</p>
            </div>
          </Reveal>
        </Container>
      </section>

      <CTABand id="about-cta" title="Tell us what you need to protect" cta={{ href: "/contact", label: "Talk to us" }} />
    </>
  );
}
