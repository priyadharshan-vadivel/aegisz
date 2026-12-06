// Import-free so `node --test` can load it.
/**
 * Hero "Connect with us" chooser. Each `interest` must be an allow-listed value in
 * src/lib/forms.ts; scripts/forms.test.ts checks that they all are.
 */
export const connectOptions = [
  { label: "Book an IAAC demo", interest: "iaac-demo" },
  { label: "Talk about security consulting and engineering", interest: "design-services" },
  { label: "Cybersecurity assessment and advisory", interest: "assessment-advisory" },
  { label: "Enterprise solutions", interest: "enterprise-solutions" },
  { label: "Cyber Sandbox early access", interest: "cyber-sandbox" },
  { label: "Partnerships", interest: "partnership" },
  { label: "General enquiry", interest: "other" },
] as const;
