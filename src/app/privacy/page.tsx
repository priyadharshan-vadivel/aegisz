import Link from "next/link";
import { LegalPage, bullets, mailLink, type LegalSection } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Notice",
  description: "What personal data AegisZ collects through this website, why, who processes it, and your rights under India's DPDP Act, 2023.",
  path: "/privacy",
});

/*
 * DRAFT, needs legal review before launch (see "NEEDS LEGAL REVIEW" in docs/HANDOFF.md).
 * Written to the DPDP Act, 2023 and DPDP Rules, 2025 from what the forms (ContactForm, EarlyAccessForm,
 * DownloadGate), the API routes and the booking links in this repo actually do. When the code changes,
 * change this text in the same commit and bump POLICY_EFFECTIVE.
 */

/** One row per item of personal data: what it is, and the only thing we use it for. */
const collected: [string, string][] = [
  ["Name", "To address you and reply to your enquiry."],
  ["Work email", "To reply to you and send what you asked for, such as the IAAC overview."],
  ["Organisation", "To understand who the enquiry is from and prepare a relevant reply."],
  ["Phone number", "To call you back about your enquiry if email is not enough."],
  ["Role (optional, contact form)", "To pitch our reply at the right level."],
  ["Message (optional)", "To answer what you asked."],
  ["Interest (the topic you choose)", "To send your enquiry to the right person."],
  ["Page source (the page you sent the form from)", "To know which product or service you were reading about."],
  ["Consent record (when you ticked the box)", "To show that you agreed, and when."],
  [
    "IP address",
    "To limit abuse. It is held briefly in server memory to rate-limit the forms, and sent to Cloudflare Turnstile for the human check. With your enquiry we store only a keyed one-way hash of it, never the address itself.",
  ],
  ["Browser user-agent string", "To spot automated or abusive submissions."],
];

const processors: [string, string][] = [
  ["Vercel", "Hosts the website and runs the form handlers. Like any host, it processes your IP address and request details to serve pages."],
  ["Neon (through Vercel)", "The database that stores each form submission."],
  ["Resend", "Delivers our notification of your enquiry, your confirmation email and the IAAC overview link."],
  ["Cloudflare Turnstile", "Checks that a form is being filled in by a person. It loads only on pages with a form."],
  ["Vimeo", "Plays the film on the homepage. Its player receives your IP address and browser details when it loads."],
  ["Cal ID", "Takes bookings when you follow a booking link. You leave this site, and Cal ID's own privacy policy applies."],
];

const rows = (items: [string, string][]) => (
  <dl className="divide-y divide-border border-y border-border">
    {items.map(([term, detail]) => (
      <div key={term} className="grid gap-1 py-3 sm:grid-cols-[14rem_1fr] sm:gap-6">
        <dt className="font-semibold text-fg">{term}</dt>
        <dd>{detail}</dd>
      </div>
    ))}
  </dl>
);

const sections: LegalSection[] = [
  {
    id: "who",
    title: "Who we are",
    body: (
      <>
        <p>
          This website is run by AegisZ, a proprietorship concern of Priyadharshan Vadivel, based in Tamil Nadu, India.
          AegisZ decides why and how the personal data described here is used; under the DPDP Act it is the &ldquo;Data
          Fiduciary&rdquo;.
        </p>
        <p>Registered address: [to be confirmed by AegisZ].</p>
      </>
    ),
  },
  {
    id: "collect",
    title: "What we collect, and why",
    body: (
      <>
        <p>
          We collect personal data only when you send it through one of three forms: the contact form, the Practical Cyber
          Sandbox early-access form and the IAAC overview request. Each item is used only for the purpose beside it.
        </p>
        {rows(collected)}
        <p>
          Booking links take you to Cal ID. We receive the details you enter there and use them only for the meeting you
          booked.
        </p>
        <p>We do not run analytics or advertising trackers, and we do not use your details for marketing.</p>
      </>
    ),
  },
  {
    id: "basis",
    title: "Legal basis: your consent",
    body: (
      <p>
        We process your details because you consent by ticking the box on the form. The box is never ticked for you, and
        the form is not sent without it. You can withdraw consent at any time (see &ldquo;Your rights&rdquo;); this does
        not affect what we did before you withdrew it.
      </p>
    ),
  },
  {
    id: "processors",
    title: "Who else processes it",
    body: (
      <>
        <p>These services process data on our behalf, or when you choose to use them:</p>
        {rows(processors)}
        <p>
          Some of these providers may process data on servers outside India. We do not sell, rent or trade your personal
          data.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <p>
        We keep your details for 12 months, unless a longer period is required by law. Deletion is automatic: every day,
        our systems delete enquiries stored through this website once they are 12 months old. You can ask us to delete
        them sooner at any time.
      </p>
    ),
  },
  {
    id: "rights",
    title: "Your rights",
    body: (
      <>
        <p>Under India&apos;s Digital Personal Data Protection Act, 2023 you have the right to:</p>
        {bullets([
          "access a summary of the personal data we hold about you and how we use it;",
          "have it corrected, completed or updated;",
          "have it erased;",
          "withdraw your consent, as easily as you gave it;",
          "nominate another person to use these rights if you die or become unable to; and",
          "have a grievance answered.",
        ])}
        <p>
          To use any of them, email {mailLink} from the address you used on the form and say what you want. One email is
          enough to withdraw consent. We may ask you to confirm who you are before we act.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Privacy contact and grievances",
    body: (
      <>
        <p>
          Questions about your personal data, and grievances, go to Priyadharshan Vadivel at {mailLink}. We will answer a
          grievance within 90 days.
        </p>
        <p>If you are not satisfied with our answer, you may complain to the Data Protection Board of India.</p>
      </>
    ),
  },
  {
    id: "security",
    title: "How we protect it",
    body: (
      <>
        <p>
          The site is served only over HTTPS. Form submissions are checked on the server, screened for spam and
          rate-limited, then stored in a managed database that only AegisZ can reach. Secrets stay on the server, and we
          keep a hash of your IP address rather than the address. No system is perfectly secure, and we do not claim ours
          is.
        </p>
        <p>
          If a personal data breach affects you, we will tell you and the Data Protection Board of India without delay, as
          the DPDP Rules require: what happened, what it may mean for you, and what we are doing about it.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        This website is for businesses and is not directed at children. Please do not send us a child&apos;s personal
        data.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this notice",
    body: (
      <p>
        If we change how we handle personal data, we will update this notice and its effective date first. Cookies and
        browser storage are covered in the{" "}
        <Link href="/cookies" className="text-fg underline underline-offset-4">
          Cookie Notice
        </Link>
        .
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      slug="privacy"
      title="Privacy Notice"
      intro={<p>What we collect through this website, why, who processes it, and how to use your rights.</p>}
      sections={sections}
    />
  );
}
