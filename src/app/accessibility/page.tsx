import { LegalPage, bullets, mailLink, type LegalSection } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Accessibility Statement",
  description: "How the AegisZ website aims to be accessible, what we have built in, and how to tell us about a barrier.",
  path: "/accessibility",
});

// DRAFT, needs legal review before launch. Lists only what the code does; make no conformance claim
// until an audit supports one.
const sections: LegalSection[] = [
  {
    id: "commitment",
    title: "Our aim",
    body: (
      <p>
        We want everyone to be able to use the AegisZ website. We aim for the Web Content Accessibility Guidelines (WCAG)
        2.2, level AA. We have not had the site independently audited, so we do not claim formal conformance.
      </p>
    ),
  },
  {
    id: "built",
    title: "What we have built in",
    body: bullets([
      "Pages use headings, landmarks and links in a logical order, and a “Skip to content” link is the first thing keyboard users reach.",
      "Everything can be used with a keyboard, with a visible focus outline. Pop-up panels, such as the menu and the Connect chooser, trap focus while open and close with Escape.",
      "Form fields have visible labels, and errors are written next to the field.",
      "Text and background colours are chosen for contrast, and meaning is never carried by colour alone.",
      "Images have text alternatives, and the main navigation also works without JavaScript.",
      "Animation is kept small and is switched off if your device asks for reduced motion.",
    ]),
  },
  {
    id: "limits",
    title: "Known limits",
    body: (
      <>
        <p>Some parts may still fall short of WCAG 2.2 AA. The ones we know about come from services we do not control:</p>
        {bullets([
          "The human check on the forms is provided by Cloudflare Turnstile. If it does not work for you, email us and we will deal with your request by email.",
          "The homepage film plays in Vimeo's player, which supplies its own controls. It starts muted.",
          "Booking a call happens on Cal ID's site, which has its own accessibility.",
        ])}
        <p>We check pages with automated tools and by hand at phone, tablet and desktop widths as we build them.</p>
      </>
    ),
  },
  {
    id: "feedback",
    title: "Tell us about a barrier",
    body: (
      <p>
        If something on the site is hard to use, email {mailLink} with the page address and what went wrong, and say how you
        would like us to reply. If you cannot use email, call or message us on the number in the footer. We will look into
        it and tell you what we can do.
      </p>
    ),
  },
];

export default function AccessibilityPage() {
  return (
    <LegalPage
      slug="accessibility"
      title="Accessibility Statement"
      intro={<p>How we aim to make this site usable by everyone, and how to tell us when it is not.</p>}
      sections={sections}
    />
  );
}
