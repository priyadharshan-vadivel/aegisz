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
 * CLAUDE.md's process pattern (signature layout 6):
 * 01 Understand → 02 Design → 03 Engineer → 04 Validate.
 * Labels only — the profile gives no bodies for these steps, so none are written.
 */
export const howWeWork = [
  { number: "01", label: "Understand" },
  { number: "02", label: "Design" },
  { number: "03", label: "Engineer" },
  { number: "04", label: "Validate" },
] as const;

export const servicesHub = {
  meta: {
    title: "Cybersecurity Services in India",
    description:
      "Cybersecurity assessment and advisory, enterprise security solutions and custom security design and engineering from AegisZ, built in India.",
    path: "/services",
  },
  eyebrow: "Services",
  title: "Cybersecurity services, built in India",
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
    short: "Assessment & advisory",
    offering: offering("01"),
    pillar: pillar("01"),
    meta: {
      title: "Cybersecurity Assessment & Advisory in India",
      description: offering("01").body,
    },
    interest: "assessment-advisory",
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
  process: [
    { number: "01", label: "Requirement", body: "We map the threat model, compliance obligations and operating environment." },
    { number: "02", label: "Design", body: "We propose the architecture and scope, reusing proven AegisZ components where possible." },
    { number: "03", label: "Build and validate", body: "We develop, test and pilot in the customer's environment." },
    { number: "04", label: "Deploy and support", body: "We hand over with documentation, then provide updates and support." },
  ],
} as const;
