import { LegalPage, bullets, mailLink, type LegalSection } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description: "The terms for using the AegisZ website: acceptable use, intellectual property, external links, no warranty, liability and governing law.",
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
    title: "Intellectual property",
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
    body: (
      <>
        <p>The site links to sites we do not run, including:</p>
        {bullets([
          "Cal ID, for booking a call or demo;",
          "LinkedIn and Instagram, for our company profiles;",
          "Dedcell Security, our technical research and offensive security collaborator.",
        ])}
        <p>
          These links are for convenience. We do not control those sites and are not responsible for their content,
          availability or privacy practices; their own terms apply when you use them.
        </p>
      </>
    ),
  },
  {
    id: "forms",
    title: "What you send us",
    body: (
      <p>
        What you send through our forms is handled as described in the Privacy Notice. Please do not send us confidential
        or sensitive material through the forms.
      </p>
    ),
  },
  {
    id: "warranty",
    title: "No warranty",
    body: (
      <p>
        We try to keep the site accurate and available, but we provide it &ldquo;as is&rdquo;. We do not promise that it
        will always be correct, complete, secure or uninterrupted, or that it is fit for any particular purpose.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <p>
        To the extent the law allows, AegisZ is not liable for any loss or damage, direct or indirect, arising from your use
        of, or inability to use, the site or any site it links to. Nothing in these terms limits liability that cannot be
        limited by law.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law and courts",
    body: (
      <p>
        These terms are governed by the laws of India. The courts of Tamil Nadu [to be confirmed by AegisZ] have
        jurisdiction over any dispute arising from them.
      </p>
    ),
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
