import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { BookingCards } from "@/components/sections/BookingCards";
import { ContactForm } from "@/components/sections/ContactForm";
import { site } from "@/content/site";
import { JsonLd, breadcrumbLd } from "@/lib/ld";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Book a Cybersecurity Call",
  description:
    "Book a cybersecurity call with AegisZ about consulting, enterprise security solutions, custom security design, a partnership or an IAAC demo.",
  path: "/contact",
});

/* Book a call first (the same four events as Connect), then how to reach us, then the form for anything else. */
export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />

      <section aria-labelledby="contact-title" className="py-section">
        <Container className="max-w-5xl">
          <h1 id="contact-title" className="text-mega text-fg">
            Book a cybersecurity call
          </h1>
          <p className="mt-6 max-w-measure text-lead text-fg-muted">Pick the call that fits. Booking opens in a new tab.</p>
          <div className="mt-14">
            <BookingCards />
          </div>
        </Container>
      </section>

      <section aria-labelledby="reach-title" className="bg-light py-section">
        <Container className="max-w-5xl">
          <h2 id="reach-title" className="text-h2 text-ink">
            Reach us directly
          </h2>
          <ul className="mt-8 space-y-1 text-lead text-ink">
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
            <li className="flex min-h-11 items-center text-zinc-500">{site.location}</li>
          </ul>
        </Container>
      </section>

      <section aria-labelledby="message-title" className="py-section">
        <Container className="max-w-5xl">
          <h2 id="message-title" className="text-h2 text-fg">
            Anything else? Send us a message
          </h2>
          <div className="mt-12 max-w-3xl">
            <ContactForm />
          </div>
          <p className="mt-16 max-w-measure text-sm text-fg-muted">
            Reporting a vulnerability? Email{" "}
            <a href={`mailto:${site.securityEmail}`} className="text-fg underline underline-offset-4">
              {site.securityEmail}
            </a>{" "}
            and see our{" "}
            <Link href="/security" className="text-fg underline underline-offset-4">
              responsible disclosure policy
            </Link>
            .
          </p>
        </Container>
      </section>
    </>
  );
}
