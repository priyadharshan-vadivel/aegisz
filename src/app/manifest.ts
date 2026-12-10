import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// The two icon files are the brand PNGs in this folder (src/app/icon.png is 512x512, apple-icon.png is 180x180).
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: site.tagline,
    start_url: "/",
    display: "browser",
    background_color: "#05070a",
    theme_color: "#05070a",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
