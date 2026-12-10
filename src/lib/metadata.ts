import type { Metadata } from "next";
import { site } from "@/content/site";

type PageMeta = {
  /** `absolute` skips the " · AegisZ" template (Home carries the brand in its own title). */
  title: string | { absolute: string };
  description: string;
  path: string;
};

// A page-level openGraph object replaces the root one, so the shared image is set explicitly.
const ogImage = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name} — cybersecurity technology, product engineering and enterprise security solutions` };

export function pageMetadata({ title, description, path }: PageMeta): Metadata {
  const social = typeof title === "string" ? `${title} · ${site.name}` : title.absolute;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: social,
      description,
      url: path,
      siteName: site.name,
      locale: "en_IN",
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: social,
      description,
      images: [ogImage.url],
    },
  };
}
