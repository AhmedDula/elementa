import type { MetadataRoute } from "next";
import { elements } from "./(site)/data/elements";

const baseUrl = process.env.SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const elementUrls = elements.map((element) => ({
    url: `${baseUrl}/elements/${element.symbol.toLowerCase()}`,
    lastModified: now,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [
    { url: baseUrl, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${baseUrl}/elements`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/trends`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    ...elementUrls,
  ];
}
