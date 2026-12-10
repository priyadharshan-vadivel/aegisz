import Link from "next/link";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { BookingCards } from "@/components/sections/BookingCards";
import { ContactForm } from "@/components/sections/ContactForm";
import { site } from "@/content/site";
import { partners } from "@/content/company";
import { JsonLd, breadcrumbLd } from "@/lib/ld";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Book a call",
  description:
    "Book an IAAC walkthrough or a partnership call, or message AegisZ about a sovereign deployment, custom security design & engineering or partnership.",
  path: "/contact",
});

export default function ContactPage() {
  const metier = partners.find((p) => p.name === "Metier Genesis")!;
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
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
              body={<p>Questions about IAAC, a sovereign deployment, custom security design & engineering or partnership.</p>}
            />
            <Reveal className="mt-12">
              <ContactForm />
            </Reveal>
          </div>

          <Stagger as="div" className="lg:pt-48">
            <aside aria-label="Other ways to reach us">
              <StaggerItem className="border-t border-border-strong py-8">
                <h2 id="direct-title" className="label">
                  Contact us directly
                </h2>
                <ul className="mt-5 space-y-1 text-lead text-fg">
                  <li>
                    <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                      {site.email}
                    </a>
                  </li>
                  <li>
                    <a href={site.phoneHref} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                      {site.phone}
                    </a>
                  </li>
                  <li className="flex min-h-11 items-center text-fg-muted">{site.location}</li>
                </ul>
              </StaggerItem>
              <StaggerItem className="border-t border-border-strong py-8 text-fg-muted">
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
              <StaggerItem className="border-y border-border-strong py-8 text-fg-muted">
                <h2 className="text-h3 text-fg">Reporting a vulnerability?</h2>
                <p className="mt-3">
                  Email{" "}
                  <a href={`mailto:${site.securityEmail}`} className="text-fg underline underline-offset-4">
                    {site.securityEmail}
                  </a>{" "}
                  instead of using this form, and see our{" "}
                  <Link href="/security" className="text-fg underline underline-offset-4">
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
