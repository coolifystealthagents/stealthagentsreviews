import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://stealthagentsreviews.com";
  return ["", "/privacy", "/terms"].map((path) => ({ url: `${base}${path}`, changeFrequency: path ? "yearly" : "monthly", priority: path ? 0.4 : 1 }));
}
