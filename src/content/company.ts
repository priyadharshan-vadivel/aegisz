/*
 * `vision` and `mission` are the profile's own words, page 5 ("02 Vision &
 * Mission"), recorded verbatim in docs/copy.md. Do not reword either — the
 * mission's "empowering" is the profile's and overrides CLAUDE.md's buzzword
 * rule. The homepage reads both from here; the About stage will reuse them.
 *
 * `overview` has no call sites yet: the About stage rebuilds it from
 * docs/copy.md. Only its first line is the profile's.
 */
export type Leader = {
  name: string;
  title: string;
  /** Optional: leave it out rather than invent one. The card renders without it. */
  summary?: string;
  /** Path under public/, e.g. "/team/name.webp". Omit for a monogram plate. */
  photo?: string;
  /** Describes the portrait for screen readers. Required even without a photo. */
  photoAlt: string;
  linkedin?: string;
};

export const company = {
  overview: [
    "AegisZ is an Indian cybersecurity technology and solutions company focused on protecting digital infrastructure through proprietary security products, enterprise cybersecurity solutions, and tailored security engineering.",
    "We address the evolving security requirements of businesses, enterprises, and institutions through practical technologies and hands-on capabilities that strengthen security posture and safeguard critical digital operations.",
    "Through these capabilities, AegisZ makes practical, trustworthy cybersecurity accessible to organisations of varying sizes and operational requirements.",
  ],

  vision: "A world where every organisation can protect its critical digital operations with security it can trust and control— backed by defenders with the practical mastery to safeguard them.",

  mission:
    "To engineer and deliver practical, trustworthy cybersecurity products, enterprise solutions, and hands-on defence environments—helping organisations protect their digital infrastructure and empowering defenders with verified real-world capability.",

  /*
   * Leadership is data: Leadership.tsx renders whatever is in this array, for
   * 2, 3 or 4 people. Order: Priyadharshan Vadivel, Jejo J, Satyajith Palliyil, Vadivel S.
   * Add nobody without Priyadharshan's say-so, and never invent a bio, photo or
   * URL. See "How to add a leader" in docs/HANDOFF.md.
   *
   * `summary` is his own wording, not the profile's: do not reword it. `photo`
   * is optional (no photo -> a monogram plate). `linkedin` is optional, and only
   * ever a real URL.
   */
  leadership: [
    {
      name: "Priyadharshan Vadivel",
      title: "Founder & Chief Executive Officer",
      summary: "Leads AegisZ's strategy, growth, partnerships and investor relations.",
      photo: "/team/priyadharshan-vadivel.webp",
      photoAlt: "Portrait of Priyadharshan Vadivel, Founder and Chief Executive Officer of AegisZ",
      linkedin: "https://www.linkedin.com/in/priyadharshan-vadivel/",
    },
    {
      name: "Jejo J",
      title: "Co-Founder & Chief Technology Officer",
      summary:
        "Leads AegisZ's technology vision, product architecture and engineering across the platform.",
      photo: "/team/jejo-j.webp",
      photoAlt: "Portrait of Jejo J, Co-Founder and Chief Technology Officer of AegisZ",
      linkedin: "https://www.linkedin.com/in/jejo-j/",
    },
    {
      name: "Satyajith Palliyil",
      title: "Director",
      // No summary and no photo yet: neither has been supplied. Do not invent either.
      photoAlt: "Initials SP, a placeholder until a portrait of Satyajith Palliyil is supplied",
    },
    {
      name: "Vadivel S",
      title: "Director",
      photoAlt: "Initials VS, a placeholder until a portrait of Vadivel S is supplied",
    },
  ] as Leader[],
};

/*
 * The profile's three pillars and four core offerings, verbatim from
 * docs/copy.md. One source for both: Home renders them, and the services pages
 * read the offerings as their own copy. Do not reword any of this.
 *
 * Offering 04 has no service page of its own — it is the products area, so it
 * links to /products. The CLAUDE.md sitemap lists three service pages for four
 * offerings, which is deliberate, not an omission.
 */
export const pillars = [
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
] as const;

export const offerings = [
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
] as const;

/*
 * Strategic relationships, verbatim from the profile's partner page. The name
 * is shown without the legal suffix. Neither is a channel partner, a
 * distributor or a reseller; do not add programme or commercial wording.
 */
export const partners = [
  {
    name: "Metier Genesis",
    href: "https://metiergenesis.com/",
    domain: "metiergenesis.com",
    logo: "/partners/metier-genesis.webp",
    logoSize: { width: 600, height: 358 },
    description:
      "Cross-border consulting and digital transformation relationship supporting international business engagements.",
  },
  {
    name: "Dedcell Security",
    href: "https://dedcellsecurity.in/",
    domain: "dedcellsecurity.in",
    logo: "/partners/dedcell.webp",
    logoSize: { width: 300, height: 300 },
    description:
      "Technical research and offensive security collaboration supporting security assessment and technical validation.",
  },
] as const;

export const partnersClosing =
  "These relationships extend AegisZ's wider technology, research, and delivery ecosystem.";

export const partnersDisclaimer =
  "Product availability and commercial arrangements are subject to individual vendor and partner agreements.";
