import { booking } from "./booking";

export const site = {
  name: "AegisZ",
  url: "https://aegisz.in",
  // The profile's footer line. The old "AI-driven cybersecurity platforms" line is retired.
  tagline: "Cybersecurity technology, product engineering and enterprise security solutions. Built in India.",
  description:
    "AegisZ is an Indian cybersecurity technology and solutions company focused on protecting digital infrastructure through proprietary security products, enterprise cybersecurity solutions, and tailored security engineering.",
  location: "Tamil Nadu, India",
  email: "contact@aegisz.in",
  phone: "+91 79049 47207",
  phoneHref: "tel:+917904947207",
  // Vulnerability reports (/security and public/.well-known/security.txt). Keep both in step.
  securityEmail: "contact@aegisz.in",
} as const;

export type NavItem = { label: string; href: string };

/*
 * The logo is the link home, so "Home" is not a nav item.
 */
export const mainNav: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "Contact", href: "/contact" },
];

/** Every "Book a demo" CTA (and the link in emails) opens the IAAC Product Demo event in a new tab. */
export const bookingUrl = booking("iaac").url;

export const demoCta: NavItem = { label: "Book a demo", href: bookingUrl };

/* The footer repeats only the four main links; deep pages are reached from their hubs. */
export const footerNav: NavItem[] = mainNav;

export const legalNav: NavItem[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Cookies", href: "/cookies" },
  { label: "Terms", href: "/terms" },
  { label: "Responsible Disclosure", href: "/security" },
  { label: "Accessibility", href: "/accessibility" },
];

/* Company social profiles: footer icons, Organization JSON-LD sameAs and llms.txt. Keep all three in step. */
export const social = [
  { name: "LinkedIn", url: "https://www.linkedin.com/company/aegisz-cybersecurity/" },
  { name: "Instagram", url: "https://www.instagram.com/aegisz.co/" },
] as const;
