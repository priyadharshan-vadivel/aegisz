/*
 * `vision` and `mission` are the profile's own words, page 5 ("02 Vision &
 * Mission"), recorded verbatim in docs/copy.md. Do not reword either — the
 * mission's "empowering" is the profile's and overrides CLAUDE.md's buzzword
 * rule. The homepage reads both from here; the About stage will reuse them.
 *
 * `overview` has no call sites yet: the About stage rebuilds it from
 * docs/copy.md. Only its first line is the profile's.
 */
export const company = {
  overview: [
    "AegisZ is an Indian cybersecurity technology and solutions company focused on protecting digital infrastructure through proprietary security products, enterprise cybersecurity solutions, and tailored security engineering.",
    "Modern attackers rarely break in. They log in with stolen credentials, act as insiders, or use trusted system tools that look like normal admin work. Our products are built for that reality: they judge what an action is trying to do, not just whether the user is allowed to do it.",
    "All intellectual property is built and owned in-house.",
  ],
  vision: "A world where every organisation can protect its critical digital operations with security it can trust and control— backed by defenders with the practical mastery to safeguard them.",

  mission:
    "To engineer and deliver practical, trustworthy cybersecurity products, enterprise solutions, and hands-on defence environments—helping organisations protect their digital infrastructure and empowering defenders with verified real-world capability.",

  /*
   * Two leaders, and only these two: narrowed by Priyadharshan on the Stage 3.5
   * job, which took the profile's two directors off the site. Do not reinstate
   * them without his say-so.
   *
   * `summary` is his own wording, supplied on that job — it is not in the
   * profile, so do not reword it either. `photo` is the profile's own portrait
   * from page 13, WebP in public/team/ at its native 480px. `linkedin` is null
   * where we have no URL — never invent one. No phone numbers on the site.
   */
  leadership: [
    {
      name: "Priyadharshan Vadivel",
      initials: "PV",
      role: "Founder & CEO",
      summary: "Leads AegisZ's strategy, growth, partnerships and investor relations.",
      linkedin: "https://www.linkedin.com/in/priyadharshan-vadivel/" as string | null,
      photo: "/team/priyadharshan-vadivel.webp" as string | null,
    },
    {
      name: "Jejo J",
      initials: "JJ",
      role: "Co-founder & CTO",
      summary:
        "Leads AegisZ's technology vision, product architecture and engineering across the platform.",
      linkedin: "https://www.linkedin.com/in/jejo-j/" as string | null,
      photo: "/team/jejo-j.webp" as string | null,
    },
  ],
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

export const partners = [
  {
    name: "Metier Genesis",
    href: "https://metiergenesis.com/",
    domain: "metiergenesis.com",
    logo: "/partners/metier-genesis.png",
    role: "Cross-border consulting relationship",
    roleDetail: "Consulting and digital transformation",
    about:
      "UAE-based (Ajman Free Zone) digital transformation consultancy, founded 2016, active across the UAE, India, Africa and Canada.",
    why: "A cross-border consulting and digital transformation relationship supporting our international business engagements.",
  },
  {
    name: "Dedcell Security",
    href: "https://dedcellsecurity.in/",
    domain: "dedcellsecurity.in",
    logo: "/partners/dedcell.png",
    role: "Technical research collaboration",
    roleDetail: "Security assessment and technical validation",
    about:
      "India-based, expert-led penetration testing firm for startups: web, API, cloud and mobile testing, code review and remediation support.",
    why: "A technical research and offensive security collaboration supporting security assessment and technical validation of our products against real-world techniques.",
  },
];
