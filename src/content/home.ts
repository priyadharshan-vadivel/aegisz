/*
 * Home copy. Every string here is the AegisZ Company Profile 2026's own wording,
 * recorded verbatim in docs/copy.md. Do not reword it, and do not add a claim
 * that is not in that file or in CLAUDE.md.
 */
import { company } from "./company";
import { iaac } from "./iaac";
import { sandbox } from "./sandbox";

export const home = {
  hero: {
    title: "Defend What Matters.",
    line: "Cybersecurity technology, product engineering and enterprise security solutions.",
    cta: "Book an IAAC demo",
  },

  /*
   * The profile's own Vision and Mission, read from company.ts so the About
   * stage reuses one copy. Verbatim: do not reword either, "empowering"
   * included.
   */
  visionMission: {
    eyebrow: "Vision & mission",
    panels: [
      { key: "mission", label: "Our mission", numeral: "01", text: company.mission },
      { key: "vision", label: "Our vision", numeral: "02", text: company.vision },
    ],
  },

  overview: {
    eyebrow: "Why AegisZ",
    title: "An Indian cybersecurity technology and solutions company",
    body: "AegisZ is an Indian cybersecurity technology and solutions company focused on protecting digital infrastructure through proprietary security products, enterprise cybersecurity solutions, and tailored security engineering.",
    pillarsLabel: "How we work",
    pillars: [
      {
        number: "01",
        title: "Cybersecurity Solutions",
        body: "Identifying and addressing organisational security requirements through assessment, advisory, and enterprise security technologies.",
      },
      {
        number: "02",
        title: "Product Engineering",
        body: "Developing proprietary cybersecurity products, practical defence platforms, and tailored customer security solutions.",
      },
      {
        number: "03",
        title: "Technology Ecosystem",
        body: "Developing relationships with international cybersecurity vendors to evaluate, position, and bring enterprise security technologies to the Indian market.",
      },
    ],
  },

  offerings: {
    eyebrow: "What we do",
    title: "Four core offerings",
    items: [
      {
        number: "01",
        title: "Cybersecurity Assessment & Advisory",
        body: "Helping organisations understand their security posture, identify vulnerabilities, and establish appropriate security controls.",
        href: "/services/assessment-advisory",
      },
      {
        number: "02",
        title: "Enterprise Cybersecurity Solutions",
        body: "Identifying and delivering suitable cybersecurity technologies aligned with organisational requirements, infrastructure, and security objectives.",
        href: "/services/enterprise-solutions",
      },
      {
        number: "03",
        title: "Custom Security Design & Engineering",
        body: "Designing, engineering, and developing customer-specific cybersecurity products and solutions for specialised requirements and complex infrastructure.",
        href: "/services/security-engineering",
      },
      {
        number: "04",
        title: "Cybersecurity Products & Practical Platforms",
        body: "Developing proprietary cybersecurity technologies and hands-on practical platforms that strengthen infrastructure protection and build verified defender capability.",
        href: "/products",
      },
    ],
  },

  iaac: {
    eyebrow: "Our product",
    title: "IAAC evaluates intent before a command runs",
    body: "IAAC evaluates the intent of administrative commands in Linux environments before execution.",
    link: `Explore ${iaac.name}`,
    href: iaac.href,
    stepsLabel: "How IAAC works",
    // iaac.steps is the profile's "How IAAC works", shared with /products/iaac.
    steps: iaac.steps,
  },

  // One source for the Sandbox copy: src/content/sandbox.ts.
  sandbox: {
    eyebrow: "In development",
    status: sandbox.label,
    title: sandbox.name,
    body: sandbox.oneLiner,
    link: `See the ${sandbox.shortName}`,
    href: sandbox.href,
    // The profile's mission list, run as a keyword band. Approved copy, and the
    // only keywords on this page that are not already a heading.
    missionsLabel: "Missions in the Sandbox",
    missions: sandbox.missions,
  },

  principles: {
    eyebrow: "Core principles",
    title: "Five principles we build on",
    items: [
      {
        number: "01",
        title: "Customer Security First",
        body: "Prioritising genuine security requirements and delivering solutions that create meaningful customer value.",
      },
      {
        number: "02",
        title: "Architecture Before Tools",
        body: "Understanding infrastructure, operational requirements, and security risks before recommending technologies.",
      },
      {
        number: "03",
        title: "Practical Innovation",
        body: "Developing useful technologies and hands-on environments that address real-world cybersecurity challenges.",
      },
      {
        number: "04",
        title: "Privacy & Sovereign Readiness",
        body: "Promoting customer control over sensitive information and supporting locally controlled security environments where appropriate.",
      },
      {
        number: "05",
        title: "Responsible Technology",
        body: "Building and delivering cybersecurity solutions with an emphasis on trust, reliability, and accountability.",
      },
    ],
  },

  leadership: {
    eyebrow: "Leadership",
    title: "Who runs AegisZ",
  },

  closing: {
    title: "See IAAC evaluate a command before it runs",
    body: "Book a walkthrough, or tell us what you are trying to protect.",
  },
};
