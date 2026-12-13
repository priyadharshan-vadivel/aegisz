import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const routes: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/services", priority: 0.9 },
  { path: "/services/assessment-advisory", priority: 0.8 },
  { path: "/services/consulting", priority: 0.8 },
  { path: "/services/enterprise-solutions", priority: 0.8 },
  { path: "/services/security-engineering", priority: 0.8 },
  { path: "/products", priority: 0.9 },
  { path: "/products/iaac", priority: 0.9 },
  { path: "/products/cyber-sandbox", priority: 0.8 },
  { path: "/partnerships", priority: 0.7 },
  { path: "/contact", priority: 0.8 },
  { path: "/security", priority: 0.4 },
  { path: "/privacy", priority: 0.2 },
  { path: "/terms", priority: 0.2 },
  { path: "/cookies", priority: 0.2 },
  { path: "/accessibility", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((r) => ({
    url: `${site.url}${r.path === "/" ? "" : r.path}`,
    lastModified,
    changeFrequency: "monthly",
    priority: r.priority,
  }));
}
