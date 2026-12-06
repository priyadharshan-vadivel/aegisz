import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { BookingCards } from "@/components/sections/BookingCards";
import { ContactForm } from "@/components/sections/ContactForm";
import { site } from "@/content/site";
import { partners } from "@/content/company";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Book a call",
  description:
    "Book an IAAC walkthrough or a partnership call, or send AegisZ a message about a sovereign deployment, security design services or partnership.",
  path: "/contact",
});

export default function ContactPage() {
  const metier = partners.find((p) => p.name === "Metier Genesis")!;
  return (
    <>
      {/* 1. Book a call: native cards linking to the public Cal.id events */}
      <Section labelledBy="contact-title" className="pt-14 sm:pt-20">
        <SectionHeading
          id="contact-title"
          as="h1"
          eyebrow="Contact"
          title="Book a call"
          body={<p>Pick a call and a length. Scheduling opens in a new tab.</p>}
        />
        <Reveal className="mt-12">
          <BookingCards />
        </Reveal>
      </Section>

      {/* 2. Or send us a message */}
      <Section labelledBy="message-title" tone="surface">
        <div className="grid gap-16 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div>
            <SectionHeading
              id="message-title"
              eyebrow="Message"
              title="Or send us a message"
              body={<p>Questions about IAAC, a sovereign deployment, design services or partnership.</p>}
            />
            <Reveal className="mt-12">
              <ContactForm />
            </Reveal>
          </div>

          <Stagger as="div" className="lg:pt-48">
            <aside aria-labelledby="direct-title" className="space-y-3">
            <StaggerItem className="rounded-tile border border-border bg-bg p-7 sm:p-8">
              <h2 id="direct-title" className="label">
                Contact us directly
              </h2>
              <ul className="mt-6 space-y-1 text-lead text-fg">
                <li className="flex items-center gap-3">
                  <Mail className="size-4 shrink-0 text-fg-subtle" aria-hidden strokeWidth={1.5} />
                  <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                    {site.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="size-4 shrink-0 text-fg-subtle" aria-hidden strokeWidth={1.5} />
                  <a href={site.phoneHref} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                    {site.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="size-4 shrink-0 text-fg-subtle" aria-hidden strokeWidth={1.5} />
                  <span>{site.location}</span>
                </li>
              </ul>
            </StaggerItem>
            <StaggerItem className="rounded-tile border border-border p-7 text-fg-muted sm:p-8">
              <h2 className="text-h3 text-fg">Outside India?</h2>
              <p className="mt-3">
                We work with international enquiries directly. AegisZ also maintains a cross-border
                consulting and digital transformation relationship with{" "}
                <a href={metier.href} target="_blank" rel="noopener noreferrer" className="text-fg underline underline-offset-4">
                  {metier.name}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                , supporting international business engagements.
              </p>
            </StaggerItem>
            <StaggerItem className="rounded-tile border border-border p-7 text-fg-muted sm:p-8">
              <h2 className="text-h3 text-fg">Reporting a vulnerability?</h2>
              <p className="mt-3">
                Email{" "}
                <a href={`mailto:${site.securityEmail}`} className="text-fg underline underline-offset-4">
                  {site.securityEmail}
                </a>{" "}
                instead of using this form, and see our{" "}
                <Link href="/trust" className="text-fg underline underline-offset-4">
                  responsible disclosure policy
                </Link>
                .
              </p>
            </StaggerItem>
            </aside>
          </Stagger>
        </div>
      </Section>
    </>
  );
}
