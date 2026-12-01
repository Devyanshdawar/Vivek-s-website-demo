import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/siteConfig";
import { getSafeSiteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSafeSiteUrl().toString().replace(/\/$/, "");
  const now = new Date();

  const storyRoutes: MetadataRoute.Sitemap = siteConfig.loveStories.items.map(
    (story) => ({
      url: `${baseUrl}/stories/${story.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...storyRoutes,
  ];
}
