/*
 * AegisZ Practical Cyber Sandbox. Every string comes from docs/copy.md, verbatim.
 *
 * It is a working prototype: the label is always "Prototype available", the
 * action is always "Request early access", and there is never anything to buy
 * or sign up for. No pricing, plans, limits or other commercial information.
 */
export const sandbox = {
  name: "AegisZ Practical Cyber Sandbox",
  shortName: "Practical Cyber Sandbox",
  subtitle: "Hands-On Defence & Skill Verification Arena",
  href: "/products/cyber-sandbox",
  label: "Prototype available",

  status: "The AegisZ Practical Cyber Sandbox is currently available as a working prototype and is being developed further.",

  /** The profile's short description. Used on the homepage band and the products hub. */
  oneLiner:
    "A browser-based cybersecurity proving ground where learners and security teams run real defensive missions in isolated, containerised environments.",

  intro:
    "The AegisZ Practical Cyber Sandbox is a unified, browser-based cybersecurity proving ground that enables learners and security teams to execute real-world defensive missions in isolated, containerised environments. Unlike conventional learning portals that focus primarily on lectures and theoretical assessments, the platform provides live practical environments where users perform defensive tasks and demonstrate verifiable technical capability.",

  missions: [
    "Linux runtime hardening",
    "Packet and log forensics",
    "Incident containment",
    "SMB infrastructure security",
    "Pre-execution threat defence",
  ],

  /** The four scorecard measures. The page draws them as an illustration, never as data. */
  scorecard: ["System changes", "Security improvements", "Closed vulnerabilities", "Blocked threats"],

  capabilities: [
    {
      number: "01",
      title: "Zero-Setup Live Infrastructure",
      body: "Instant browser access to isolated Linux servers and small-business network environments without local hardware dependencies or complex virtual machine setup.",
    },
    {
      number: "02",
      title: "Real Operational Missions",
      body: "Hands-on defensive scenarios covering Linux runtime hardening, packet and log forensics, incident containment, SMB infrastructure security, and pre-execution threat defence powered by AegisZ IAAC.",
    },
    {
      number: "03",
      title: "Automated Skill Verification",
      body: "Telemetry-based assessment of system changes, security improvements, closed vulnerabilities, and blocked threats through a Practical Readiness Scorecard.",
    },
    {
      number: "04",
      title: "Isolated Environment Evaluation",
      body: "Isolated environments enabling growing businesses and security teams to evaluate defensive workflows and test AegisZ IAAC without affecting production infrastructure.",
    },
  ],

  designedFor: [
    "Universities and engineering departments",
    "Cybersecurity training institutes",
    "Students and aspiring security professionals",
    "Growing businesses and enterprise security teams",
  ],
};
