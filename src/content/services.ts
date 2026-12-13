/*
 * Services copy.
 *
 * Every string here is the profile's own wording, recorded verbatim in
 * docs/copy.md, except `designServices`, which is the approved copy from the
 * old /design-services page and moves to /services/security-engineering with
 * this stage. Do not add a claim that is not in copy.md or CLAUDE.md.
 *
 * Two deliberate absences. The source has no audience wording and no
 * engagement path for offerings 01 and 02, so those two pages carry neither
 * section — they are thin on purpose rather than filled with invented copy.
 *
 * Meta descriptions are built from copy.md's offering wording, NOT from the
 * rows in docs/website-upgrade-plan.md: those name VAPT, penetration testing,
 * XDR, PAM, email, cloud and OT security and automation engineering, none of
 * which the profile supports. Same reason the plan's "VAPT & Security
 * Assessment Services in India" title is not used. Decided by Priyadharshan on
 * the Services stage; the plan's other three titles are kept verbatim.
 */
import type { Interest } from "@/lib/forms";
import { offerings, pillars } from "./company";

const offering = (number: string) => offerings.find((o) => o.number === number)!;
const pillar = (number: string) => pillars.find((p) => p.number === number)!;

/**
 * How we work: the one numbered sequence on Home. Wording approved by
 * Priyadharshan (Phase 1b). Shown only on Home; other pages link to /#process.
 */
export const howWeWork = [
  { number: "01", label: "Understand", body: "We sit with your team to understand your environment and security requirements." },
  { number: "02", label: "Design", body: "We recommend the right approach: a proven product from a global vendor, or a solution built for you." },
  { number: "03", label: "Engineer", body: "We source the product from the vendor, or engineer the solution ourselves." },
  { number: "04", label: "Validate", body: "We test it against your defined security objectives." },
  { number: "05", label: "Deploy", body: "We deploy it into your infrastructure and network." },
] as const;

export const servicesHub = {
  meta: {
    title: "Cybersecurity Services in India",
    description:
      "Cybersecurity assessment and consulting, enterprise security solutions and custom security design and engineering from AegisZ, built in India.",
    path: "/services",
  },
  eyebrow: "Services",
  title: "Cybersecurity services and consulting, built in India",
  // copy.md, "Positioning" → Overview. Verbatim.
  overview:
    "AegisZ is an Indian cybersecurity technology and solutions company focused on protecting digital infrastructure through proprietary security products, enterprise cybersecurity solutions, and tailored security engineering.",
  offerings,
  /** Offering 04 is the products area, so its card leaves /services. */
  productsLink: "See our products",
};

export type ServicePage = {
  path: string;
  /** Short label for the breadcrumb and the footer. */
  short: string;
  offering: (typeof offerings)[number];
  /** The pillar this offering sits under (copy.md, "Three pillars") — the hero's one line. */
  pillar: (typeof pillars)[number];
  meta: { title: string; description: string };
  /** Allow-listed ?interest= value for this page's contact CTA. See src/lib/forms.ts. */
  interest: Interest;
};

export const servicePages: ServicePage[] = [
  {
    path: "/services/assessment-advisory",
    short: "Assessment",
    offering: offering("01"),
    pillar: pillar("01"),
    meta: {
      title: "Cybersecurity Assessment in India",
      description: offering("01").body,
    },
    interest: "assessment-advisory",
  },
  {
    path: "/services/consulting",
    short: "Consulting",
    offering: offering("05"),
    pillar: pillar("01"),
    meta: {
      title: "Cybersecurity Consulting in India",
      description: offering("05").body,
    },
    interest: "consulting",
  },
  {
    path: "/services/enterprise-solutions",
    short: "Enterprise solutions",
    offering: offering("02"),
    // Pillar 03: evaluating, positioning and bringing enterprise security
    // technologies to the Indian market is what this offering is.
    pillar: pillar("03"),
    meta: {
      title: "Enterprise Cybersecurity Solutions India",
      description: offering("02").body,
    },
    interest: "enterprise-solutions",
  },
  {
    path: "/services/security-engineering",
    short: "Security engineering",
    offering: offering("03"),
    pillar: pillar("02"),
    meta: {
      title: "Custom Cybersecurity Product Development",
      description: offering("03").body,
    },
    // Reuses the existing allow-list value rather than renaming it: leads
    // already recorded against "design-services" stay comparable.
    interest: "design-services",
  },
];

export const servicePage = (path: string) => servicePages.find((p) => p.path === path)!;

/** Areas of engagement on /services/consulting. */
export const consulting = {
  heading: "Areas of engagement",
  areas: [
    "Security strategy and roadmap",
    "Architecture and technology selection advisory",
    "Vendor-neutral solution evaluation",
    "Security policy and governance guidance",
    "Incident readiness planning",
    "Ongoing technical advisory",
  ],
} as const;

/*
 * The old /design-services copy, moved to /services/security-engineering.
 * The "Commercial model" terms that sat beside it — ownership and per-engagement
 * terms — are deleted under CLAUDE.md's no-commercial-information rule, and the
 * "Best for" line went with them: the engagements below are the audience.
 */
export const designServices = {
  summary:
    "When an off-the-shelf product doesn't fit, AegisZ designs and builds a security product to the customer's exact requirement, on the same core technology that powers IAAC.",
  engagements: [
    "Government security requirements that must be built, hosted and controlled in India.",
    "Sovereign or air-gapped deployments where no data may leave the network.",
    "Sector-specific controls for regulated industries such as banking, insurance and critical infrastructure.",
    "Integration of AegisZ enforcement and audit capabilities into a customer's existing systems.",
  ],
} as const;
