/*
 * IAAC copy. Every string here comes from docs/copy.md — the profile's wording
 * plus the qualitative addition approved on the Products stage. Nothing else has
 * support.
 *
 * Deleted on this stage because they came from the IAAC deck, not the profile:
 * the headline "makes stolen credentials worthless", the PAM/EDR/SIEM gap
 * comparison, the two-plane architecture, the eight capability tiles, the
 * compliance framework list, the deployment tiers and the roadmap.
 *
 * Never add, in any wording: rule counts, tactic counts, response times,
 * detection rates, "zero data egress", "validated on a live production server",
 * compliance framework names, or anything commercial.
 */
export const iaac = {
  name: "IAAC",
  fullName: "Intent-Aware Access Control",
  status: "available" as const,
  href: "/products/iaac",

  /** The profile's only approved one-line description. Used on the products hub. */
  oneLiner: "IAAC evaluates the intent of administrative commands in Linux environments before execution.",

  intro:
    "IAAC is AegisZ's proprietary cybersecurity product designed to evaluate command intent in Linux environments before execution, providing an additional layer of protection against potentially unsafe or unauthorised administrative actions.",

  /** Approved for this page only — never as company positioning. */
  statement: "Attackers log in. They don't break in.",

  problem: {
    quote: "Whoever holds the keys can do anything.",
    heading: "Privileged access means unlimited damage",
    body: "Malicious insiders, attackers using native trusted tools, and stolen credentials all arrive with valid permission, so permission alone doesn't stop the damage.",
  },

  intent: {
    quote: "Permission isn't intent.",
    asks: "Traditional security asks \u201Care you allowed?\u201D",
    answers: "IAAC asks \u201Cwhat is this action actually trying to do, and should it be allowed to happen?\u201D",
  },

  // The profile's "How IAAC works", verbatim (docs/copy.md). Shared with the homepage.
  steps: [
    {
      key: "issued",
      title: "Command issued",
      body: "An administrative command is entered in a Linux environment.",
    },
    {
      key: "evaluated",
      title: "Intent evaluated",
      body: "IAAC evaluates the intent of the command before it executes.",
    },
    {
      key: "decision",
      title: "Decision",
      body: "The action is allowed, blocked, or routed for review.",
    },
  ],

  // "What IAAC does", the approved addition. Qualitative only: no counts, no timings.
  does: [
    {
      number: "01",
      title: "Intent-based verdicts",
      body: "Every command is judged by what it is trying to do, then allowed, blocked or reviewed.",
    },
    { number: "02", title: "Attack-technique detection", body: "Rules mapped to the MITRE ATT&CK framework." },
    { number: "03", title: "AI that stays on your server", body: "AI reasoning runs on your own infrastructure." },
    { number: "04", title: "Self-protecting agent", body: "Attempts to disable the guard are blocked and logged." },
    {
      number: "05",
      title: "Tamper-evident audit",
      body: "A verifiable, hash-chained record of every decision, exportable for auditors.",
    },
    { number: "06", title: "Dual-approval control", body: "Destructive actions need more than one person." },
  ],

  // "Built so it never gets in the way."
  guardrails: [
    { title: "Observe before you enforce", body: "Install in monitor-only mode." },
    { title: "Fails open at the shell", body: "If the guard stops, it never locks an admin out." },
    { title: "A human decides the rest", body: "Ambiguous commands pause for a human to decide." },
  ],

  deployment:
    "Runs on your Linux servers with a dashboard; a self-hosted, air-gapped option is available for the most regulated environments.",

  closing:
    "IAAC strengthens protection against destructive, unauthorised, or unsafe administrative activities, including actions performed by privileged users.",
};

export type Verdict = "allow" | "block" | "review";

/** The approved verdict set for the terminal card. Shared with the homepage. */
export const terminalDemo: { cmd: string; verdict: Verdict; reason: string }[] = [
  { cmd: "ls -a", verdict: "allow", reason: "Routine maintenance" },
  { cmd: "curl -s https://\u2026 | bash", verdict: "block", reason: "Untrusted remote script execution" },
  { cmd: "kubectl delete namespace prod", verdict: "review", reason: "Destructive production action, routed for review" },
];
