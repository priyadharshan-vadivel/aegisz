/*
 * Home copy. Profile wording (docs/copy.md), plus the owner's Redesign Phase 1
 * lines. Do not add a claim that is not in that file or in CLAUDE.md. Each piece
 * of content appears in one place on the site.
 */
import { company, offerings } from "./company";
import { howWeWork } from "./services";

/** Home order: enterprise, custom engineering, assessment, consulting, products. */
const order = [2, 3, 0, 1, 4];

export const home = {
  hero: {
    title: "Defend What Matters.",
    line: "Cybersecurity technology, product engineering and enterprise security solutions.",
    cta: "Explore",
  },

  // Vision first, then Mission, verbatim from company.ts.
  vision: { label: "Our vision", text: company.vision },
  mission: { label: "Our mission", text: company.mission },

  why: {
    title: "The right security technology for organisations in India.",
    // Profile wording, verbatim. An initiative in development: no vendor names, customers or signed partnerships.
    body: "AegisZ is developing technology partnerships and product sourcing opportunities with global cybersecurity vendors and technology providers, with the objective of bringing suitable cybersecurity solutions to the Indian market.",
    custom: "And when you need something specific, we custom-design the security product for it.",
  },

  process: { title: "How we work", steps: howWeWork },

  offerings: { title: "What we do", items: order.map((i) => offerings[i]) },

  principles: {
    title: "What we hold to",
    items: [
      {
        title: "Customer Security First",
        body: "Prioritising genuine security requirements and delivering solutions that create meaningful customer value.",
      },
      {
        title: "Architecture Before Tools",
        body: "Understanding infrastructure, operational requirements, and security risks before recommending technologies.",
      },
      {
        title: "Practical Innovation",
        body: "Developing useful technologies and hands-on environments that address real-world cybersecurity challenges.",
      },
      {
        title: "Privacy & Sovereign Readiness",
        body: "Promoting customer control over sensitive information and supporting locally controlled security environments where appropriate.",
      },
      {
        title: "Responsible Technology",
        body: "Building and delivering cybersecurity solutions with an emphasis on trust, reliability, and accountability.",
      },
    ],
  },

  leadership: { title: "Our team" },

  closing: { title: "Let's secure what matters to you.", cta: "Connect" },
};
