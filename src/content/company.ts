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
  /** Square portrait under public/. Omit for an initials tile. */
  photo?: string;
  /** Shown on the tile when there is no photo. */
  initials?: string;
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
   * Rendered by Leadership.tsx as name and designation only: no bios, no
   * LinkedIn. Add nobody without Priyadharshan's say-so.
   */
  leadership: [
    { name: "Priyadharshan Vadivel", title: "Founder & Chief Executive Officer", photo: "/team/priyadharshan-vadivel.webp" },
    { name: "Satyajith Palliyil", title: "Director", photo: "/team/satyajith-palliyil.webp" },
    { name: "Vadivel S", title: "Director", photo: "/team/vadivel-s.webp" },
    { name: "Jejo J", title: "Co-Founder", photo: "/team/jejo-j.webp" },
    { name: "Anush Satyajit", title: "Cybersecurity Lead", photo: "/team/anush-satyajit.webp" },
    { name: "Lloyd Lewis", title: "Cybersecurity Lead", photo: "/team/louis-lloyd.webp" },
    { name: "Naresh Kumar B", title: "Consultant", photo: "/team/naresh-kumar-b-2.webp" },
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
    title: "Cybersecurity Assessment",
    body: "Helping organisations understand their security posture, identify vulnerabilities, and establish appropriate security controls.",
    href: "/services/assessment-advisory",
  },
  {
    number: "05",
    title: "Cybersecurity Consulting",
    body: "Independent, vendor-neutral guidance to plan, prioritise and strengthen your organisation's security.",
    href: "/services/consulting",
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
 * Strategic relationship, verbatim from the profile's partner page. Not a
 * channel partner, distributor or reseller; no programme or commercial wording.
 */
export const partners = [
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

export const partnersDisclaimer =
  "Product availability and commercial arrangements are subject to individual vendor and partner agreements.";
