import { LegalPage, bullets, mailLink, type LegalSection } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Cookie Notice",
  description: "The cookies and browser storage the AegisZ website sets: none of its own, and no analytics or advertising trackers.",
  path: "/cookies",
});

// DRAFT, needs legal review before launch. Matches the code: no first-party cookies, localStorage or
// sessionStorage, and no analytics. If any of that changes, update this page in the same commit.
const sections: LegalSection[] = [
  {
    id: "summary",
    title: "In short",
    body: (
      <p>
        The AegisZ website does not set cookies of its own, does not use analytics or advertising trackers, and does not
        ask you to accept a cookie banner for that reason.
      </p>
    ),
  },
  {
    id: "own",
    title: "What the site itself stores",
    body: (
      <p>
        Nothing in your browser&apos;s cookies, local storage or session storage. The fonts are served from our own
        domain, not from a third party.
      </p>
    ),
  },
  {
    id: "third",
    title: "Third-party services",
    body: (
      <>
        {bullets([
          <>
            <strong>Cloudflare Turnstile</strong> loads on pages with a form (contact, Cyber Sandbox early access and the
            IAAC overview request) to check that a person is filling it in. Cloudflare runs it and may use browser
            storage or similar technology for that check, under Cloudflare&apos;s own terms and privacy policy.
          </>,
          <>
            <strong>Cal.id</strong> is a separate site. If you follow a &ldquo;Book a demo&rdquo; link you leave AegisZ,
            and Cal.id&apos;s cookie and privacy terms apply there.
          </>,
          <>
            <strong>Vimeo</strong> serves the film on the homepage. The player loads, and plays muted, when it scrolls
            into view (if your device asks for reduced motion, only when you press play). We ask Vimeo not to track
            you; Vimeo may still use storage or similar technology under its own terms and privacy policy.
          </>,
        ])}
        <p>Our hosting provider, Vercel, may also keep standard server logs; these are not cookies.</p>
      </>
    ),
  },
  {
    id: "control",
    title: "Your choices",
    body: (
      <p>
        You can block or delete cookies and site data in your browser settings. If you block what Turnstile needs, the
        forms may not be able to confirm you are a person, and you can email {mailLink} instead.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes",
    body: <p>If we add analytics or anything else that stores data in your browser, we will update this page first.</p>,
  },
];

export default function CookiesPage() {
  return (
    <LegalPage
      slug="cookies"
      title="Cookie Notice"
      intro={<p>What this website stores in your browser, and what third parties may.</p>}
      sections={sections}
    />
  );
}
