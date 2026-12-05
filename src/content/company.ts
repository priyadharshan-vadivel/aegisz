/*
 * `overview`, `vision` and `mission` have no call sites: the About stage rebuilds
 * them from docs/copy.md. The first overview line is the profile's; `vision`
 * still carries the retired "top 10 by 2030" claim that CLAUDE.md drops.
 */
export const company = {
  overview: [
    "AegisZ is an Indian cybersecurity technology and solutions company focused on protecting digital infrastructure through proprietary security products, enterprise cybersecurity solutions, and tailored security engineering.",
    "Modern attackers rarely break in. They log in with stolen credentials, act as insiders, or use trusted system tools that look like normal admin work. Our products are built for that reality: they judge what an action is trying to do, not just whether the user is allowed to do it.",
    "All intellectual property is built and owned in-house.",
  ],
  vision:
    "To be among India's top 10 cybersecurity product makers by 2030, and a globally recognised name in protecting digital ecosystems.",
  mission: [
    {
      icon: "landmark",
      title: "Build a secure digital government for India",
      short: "Public systems protected by security built and controlled in India.",
      body: "Protect the public systems, data and services that citizens depend on, with security built and controlled in India.",
    },
    {
      icon: "cpu",
      title: "Make world-class security IP in India",
      short: "Design and own core security technology, not resell it.",
      body: "Design and own core cybersecurity technology rather than resell it.",
    },
    {
      icon: "lock",
      title: "Keep sensitive data sovereign",
      short: "Analysis runs inside your environment; critical data never leaves.",
      body: "Build products where analysis runs inside the customer's environment and critical data never has to leave it.",
    },
    {
      icon: "shield",
      title: "Stop damage before it happens",
      short: "Prevent harmful actions in real time, not report them after.",
      body: "Prevent harmful actions in real time instead of reporting them after the fact.",
    },
    {
      icon: "globe",
      title: "Deliver globally through trusted partners",
      short: "Indian-built security for every region we serve.",
      body: "Take Indian-built security to enterprises and governments in every region we serve.",
    },
  ],
  /*
   * The profile's four leaders, in profile order. `photo` is a path under
   * /public (square WebP in public/team/) or null, which falls back to the
   * initials. `linkedin` is null where we have no URL — never invent one.
   * No phone numbers on the site.
   */
  leadership: [
    {
      name: "Satyajith Palliyil",
      initials: "SP",
      role: "Director",
      linkedin: null as string | null,
      photo: null as string | null,
    },
    {
      name: "Priyadharshan Vadivel",
      initials: "PV",
      role: "Founder & CEO",
      linkedin: "https://www.linkedin.com/in/priyadharshan-vadivel/" as string | null,
      photo: "/team/priyadharshan-vadivel.webp" as string | null,
    },
    {
      name: "Vadivel S",
      initials: "VS",
      role: "Director",
      linkedin: null as string | null,
      photo: null as string | null,
    },
    {
      name: "Jejo J",
      initials: "JJ",
      role: "Co-Founder & CTO",
      linkedin: "https://www.linkedin.com/in/jejo-j/" as string | null,
      photo: "/team/jejo-j.webp" as string | null,
    },
  ],
};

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
