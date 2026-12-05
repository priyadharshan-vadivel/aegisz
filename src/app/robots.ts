import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // /components-preview is an internal component reference, not a page to index.
    rules: [{ userAgent: "*", allow: "/", disallow: ["/components-preview"] }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
