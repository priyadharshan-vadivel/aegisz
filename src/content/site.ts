import { eventUrl, walkthrough } from "./booking";

export const site = {
  name: "AegisZ",
  url: "https://aegisz.in",
  // The profile's footer line. The old "AI-driven cybersecurity platforms" line is retired.
  tagline: "Cybersecurity technology, product engineering and enterprise security solutions. Built in India.",
  description:
    "AegisZ is an Indian cybersecurity technology and solutions company focused on protecting digital infrastructure through proprietary security products, enterprise cybersecurity solutions, and tailored security engineering.",
  location: "Tamil Nadu, India",
  email: "contact@aegisz.in",
  phone: "+91 90808 83442",
  phoneHref: "tel:+919080883442",
  // Vulnerability reports (/security and public/.well-known/security.txt). Keep both in step.
  securityEmail: "contact@aegisz.in",
} as const;

export type NavItem = { label: string; href: string };

/*
 * The profile's sitemap. /partnerships and /about are built in later stages, so
 * they 404 on the branch preview until then. The logo is the link home, so
 * "Home" is not a nav item.
 */
export const mainNav: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Every "Book a demo" CTA (and the link in emails) opens the Product Walkthrough event in a new tab. */
export const bookingUrl = eventUrl(walkthrough);

export const demoCta: NavItem = { label: "Book a demo", href: bookingUrl };

/* The footer carries the three service pages; the header keeps one Services link. */
export const footerNav: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Assessment & advisory", href: "/services/assessment-advisory" },
  { label: "Enterprise solutions", href: "/services/enterprise-solutions" },
  { label: "Security engineering", href: "/services/security-engineering" },
  { label: "Products", href: "/products" },
  { label: "IAAC", href: "/products/iaac" },
  { label: "Cyber Sandbox", href: "/products/cyber-sandbox" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Cookie Notice", href: "/cookies" },
  { label: "Responsible Disclosure", href: "/security" },
  { label: "Accessibility", href: "/accessibility" },
];

// Company LinkedIn page. Footer shows the link only once this is set.
// TODO: add the company LinkedIn URL when the page exists.
export const companyLinkedIn: string | null = null;
