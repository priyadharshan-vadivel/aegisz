import { site } from "@/content/site";

/*
 * Structured data. Organization lives in app/layout.tsx and ships on every
 * page; these are the per-page blocks.
 *
 * A <script type="application/ld+json"> is a data block, not executable code,
 * so it is not the CSP problem Next's own hydration scripts are. "<" is escaped
 * so the payload can never close the tag early. Everything passed in is a site
 * constant — never request data, never user input.
 *
 * Never add aggregateRating, review, offers or price: we publish no commercial
 * information and have no ratings to report.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** One id for the AegisZ Organization, so every block's publisher/provider points at the same node. */
export const orgId = `${site.url}/#organization`;

const abs = (path: string) => `${site.url}${path === "/" ? "" : path}`;

/** BreadcrumbList for an inner page. Pass the trail without the page's own host. */
export function breadcrumbLd(trail: readonly { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

/**
 * Service, for a service page whose description is approved copy. `description`
 * must be the profile's own wording: this block is published machine-readable
 * copy and gets the same scrutiny as the page.
 */
export function serviceLd({ name, description, path }: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    url: abs(path),
    provider: {
      "@type": "Organization",
      "@id": orgId,
      name: site.name,
      url: site.url,
    },
    areaServed: { "@type": "Country", name: "India" },
  };
}

/** SoftwareApplication for a product page. Approved copy only; no offers, ratings or price. */
export function softwareLd({
  name,
  description,
  path,
  applicationCategory = "SecurityApplication",
  operatingSystem = "Linux",
}: {
  name: string;
  description: string;
  path: string;
  applicationCategory?: string;
  operatingSystem?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    applicationCategory,
    operatingSystem,
    url: abs(path),
    publisher: { "@type": "Organization", "@id": orgId, name: site.name, url: site.url },
  };
}
