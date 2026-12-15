import type { MetadataRoute } from "next";
import { getSiteBaseUrl } from "@/data/site";
import { locales } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteBaseUrl();

  const staticPaths = [
    "",
    "/experiences",
    "/menu",
    "/gallery",
    "/contact",
  ];

  const entries: MetadataRoute.Sitemap = [];
  for (const locale of locales) {
    for (const subPath of staticPaths) {
      entries.push({
        url: `${baseUrl}/${locale}${subPath}`,
        lastModified: new Date(),
        changeFrequency: subPath === "" || subPath === "/menu" ? "weekly" : "monthly",
        priority: subPath === "" ? 1 : 0.8,
      });
    }
  }

  return entries;
}
