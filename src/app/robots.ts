import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // /components-preview is an internal reference (404 in production); /api is not content.
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/components-preview"] }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
