import { LegalPage, bullets, mailLink, type LegalSection } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "What personal data AegisZ collects through this website, why, where it goes, and your rights under India's DPDP Act, 2023.",
  path: "/privacy",
});

// DRAFT, needs legal review before launch (see docs/HANDOFF.md). Written from what the forms and API
// routes in this repo actually do. Change the text only when the code changes, and bump POLICY_EFFECTIVE.
const sections: LegalSection[] = [
  {
    id: "who",
    title: "Who we are",
    body: (
      <p>
        This site is operated by AegisZ, a proprietorship concern of Priyadharshan Vadivel. AegisZ is an Indian
        cybersecurity technology and solutions company. We decide why and how the personal data described here is used. Questions about it go to {mailLink}.
      </p>
    ),
  },
  {
    id: "collect",
    title: "What we collect",
    body: (
      <>
        <p>We collect personal data only when you send it to us through one of three forms on this site:</p>
        {bullets([
          <>
            <strong>Contact form</strong> (and the Cyber Sandbox early-access form, which uses the same route): name, work
            email, company, phone number, the topic you are interested in, and, if you choose to give them, your role and a
            message.
          </>,
          <>
            <strong>IAAC overview request</strong>: name, work email, company and phone number.
          </>,
          <>
            <strong>Consent record</strong>: when you ticked the consent box, and the page you submitted from.
          </>,
        ])}
        <p>
          To limit abuse we also store your browser&apos;s user-agent string and a keyed one-way hash of your IP address.
          We do not store the IP address itself with your request. Request counts by IP address are held briefly in server
          memory for rate limiting.
        </p>
        <p>
          Our hosting provider, like any web host, processes your IP address and request details to serve pages and may keep
          standard server logs under its own terms.
        </p>
        <p>We do not run analytics or advertising trackers on this site. See the Cookie Notice.</p>
      </>
    ),
  },
  {
    id: "why",
    title: "Why we use it",
    body: (
      <>
        <p>Only to deal with your request: to reply to your message, to send the IAAC overview you asked for, and to follow up on that request.</p>
        <p>The user-agent and IP hash are used only to detect and limit abuse of the forms.</p>
        <p>We do not use your details for marketing unless you ask us to.</p>
      </>
    ),
  },
  {
    id: "consent",
    title: "Your consent",
    body: (
      <p>
        We process your details because you give consent by ticking the box on the form. You can withdraw it at any time,
        as described under &ldquo;Your rights&rdquo;. Withdrawing consent does not affect what we did before you withdrew
        it.
      </p>
    ),
  },
  {
    id: "where",
    title: "Where it goes",
    body: (
      <>
        <p>These services handle your data on our behalf when you use a form:</p>
        {bullets([
          "Our database, hosted on Neon through Vercel, stores each submission.",
          "Resend, our email provider, delivers the notification to us, the confirmation to you, and the IAAC overview link.",
          "Our own mailbox receives the notification, including everything you wrote in the form.",
          "Cloudflare Turnstile checks that a form is being filled in by a person. It is loaded only on pages that have a form.",
          "Vimeo serves the film on the homepage; its player receives your IP address and browser details when it loads.",
          "Vercel hosts the website.",
        ])}
        <p>
          If you use the &ldquo;Book a demo&rdquo; link, you leave this site for Cal.id, which handles the booking under its
          own privacy policy. We do not pass your form details to it.
        </p>
        <p>
          These providers may process data on servers outside India. We do not sell, rent or trade your personal data.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <p>
        We keep your details for as long as we need them to deal with your request and keep a record of it, and then delete
        them. You can ask us to delete them sooner at any time.
      </p>
    ),
  },
  {
    id: "rights",
    title: "Your rights under the DPDP Act, 2023",
    body: (
      <>
        <p>Under India&apos;s Digital Personal Data Protection Act, 2023, you have the right to:</p>
        {bullets([
          "get a summary of the personal data we process about you and how we process it;",
          "ask us to correct, complete or update it;",
          "ask us to erase it;",
          "withdraw your consent;",
          "have a grievance dealt with (see below); and",
          "nominate another person to exercise these rights if you die or become unable to.",
        ])}
        <p>Email {mailLink} from the address you used on the form, saying what you want. We may ask you to confirm who you are first.</p>
      </>
    ),
  },
  {
    id: "grievance",
    title: "Complaints and grievances",
    body: (
      <p>
        If you are unhappy with how we have handled your data, write to {mailLink} first so we can put it right. If you are
        still not satisfied, you may complain to the Data Protection Board of India once you have used our grievance
        process.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: <p>This site is for businesses and is not aimed at children. Please do not send us a child&apos;s personal data.</p>,
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: <p>If we change how we handle your data, we will update this page and its effective date.</p>,
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      slug="privacy"
      title="Privacy Policy"
      intro={<p>What we collect through this website, why, where it goes, and how to use your rights.</p>}
      sections={sections}
    />
  );
}
