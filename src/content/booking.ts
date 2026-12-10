/*
 * Cal ID booking: the four public events, in this order. The Connect dialog and
 * the /contact "Book a call" block both render this list, and each link opens
 * Cal ID in a new tab. Nothing is embedded. Never add the Investor Meeting event.
 * Import-free so `node --test` can load it.
 */

export const bookingProfileUrl = "https://cal.id/priyadharshan-aegisz";

export type BookingEvent = {
  id: "enterprise" | "custom" | "partnership" | "iaac";
  title: string;
  body: string;
  url: string;
};

export const bookingEvents: BookingEvent[] = [
  {
    id: "enterprise",
    title: "Enterprise Security Solutions",
    body: "Find the right cybersecurity technology for your organisation, sourced from global vendors and matched to your infrastructure.",
    url: `${bookingProfileUrl}/enterprise-security-solutions`,
  },
  {
    id: "custom",
    title: "Custom Security Design",
    body: "Need something specific? We design and engineer security solutions built for your environment.",
    url: `${bookingProfileUrl}/security-design`,
  },
  {
    id: "partnership",
    title: "Partnership Call",
    body: "For cybersecurity vendors and technology providers looking to bring their solutions to the Indian market.",
    url: `${bookingProfileUrl}/partnership-call`,
  },
  {
    id: "iaac",
    title: "IAAC Product Demo",
    body: "A live walkthrough of IAAC, AegisZ's Intent-Aware Access Control for Linux.",
    url: `${bookingProfileUrl}/product-walkthrough`,
  },
];

export const booking = (id: BookingEvent["id"]) => bookingEvents.find((e) => e.id === id)!;
