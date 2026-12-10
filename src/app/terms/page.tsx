import { LegalPage, bullets, mailLink, type LegalSection } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description: "The terms for using the AegisZ website: acceptable use, our content, links, availability and liability.",
  path: "/terms",
});

// DRAFT, needs legal review before launch (see docs/HANDOFF.md).
const sections: LegalSection[] = [
  {
    id: "agree",
    title: "Using this site",
    body: (
      <p>
        These terms apply when you use www.aegisz.in (the &ldquo;site&rdquo;), operated by AegisZ, a proprietorship concern
        of Priyadharshan Vadivel. By using it you agree to them. If you do not
        agree, please do not use the site.
      </p>
    ),
  },
  {
    id: "info",
    title: "What the site is",
    body: (
      <>
        <p>
          The site describes AegisZ, its services and its products. It is general information, not advice, and not an offer.
          Products and services are provided only under a separate written agreement with us. Product availability and
          commercial arrangements are subject to those agreements.
        </p>
        <p>The Practical Cyber Sandbox is a working prototype. Early access is by request.</p>
      </>
    ),
  },
  {
    id: "use",
    title: "Acceptable use",
    body: (
      <>
        <p>You agree not to:</p>
        {bullets([
          "attack, probe or disrupt the site or its forms, other than as set out in our responsible disclosure policy;",
          "use bots or scripts to submit the forms, or send false details;",
          "try to access data that is not yours;",
          "use the site to break the law or others' rights.",
        ])}
      </>
    ),
  },
  {
    id: "ip",
    title: "Our content",
    body: (
      <p>
        The text, design, logos and software on this site belong to AegisZ or its licensors. You may view and share the
        pages and quote short extracts with credit. Anything else needs our written permission.
      </p>
    ),
  },
  {
    id: "links",
    title: "Links to other sites",
    body: <p>Links to other sites, including booking and partner sites, are for convenience. We do not control them and are not responsible for them.</p>,
  },
  {
    id: "forms",
    title: "What you send us",
    body: (
      <p>
        What you send through our forms is handled as described in the Privacy Policy. Please do not send us confidential
        or sensitive material through the forms.
      </p>
    ),
  },
  {
    id: "warranty",
    title: "No warranty and limited liability",
    body: (
      <p>
        We try to keep the site accurate and available, but we provide it as it is and cannot promise it will always be
        correct, complete or uninterrupted. To the extent the law allows, AegisZ is not liable for loss arising from your
        use of, or inability to use, the site.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    body: <p>These terms are governed by the laws of India.</p>,
  },
  {
    id: "changes",
    title: "Changes and contact",
    body: (
      <p>
        We may update these terms and will change the effective date when we do. Questions: {mailLink}.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      slug="terms"
      title="Terms of Use"
      intro={<p>The rules for using the AegisZ website.</p>}
      sections={sections}
    />
  );
}
