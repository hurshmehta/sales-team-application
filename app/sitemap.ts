import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: "https://paramountlifegroup.com",
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://paramountlifegroup.com/join",
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://paramountlifegroup.com/ai",
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
