// Web App Manifest describing EyeKoa icons, display mode, and Optical Atlas theme colors.
import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/siteConfig";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.brand.name,
    short_name: siteConfig.brand.name,
    description: siteConfig.brand.tagline,
    start_url: "/en",
    display: "standalone",
    background_color: "#060f0c",
    theme_color: "#060f0c",
    lang: "en",
    categories: ["health", "productivity", "utilities"],
    icons: [
      {
        src: "/images/app-icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
