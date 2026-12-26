import type { MetadataRoute } from "next";

import { servicesContent } from "@/data/mocks/services";
import { workVideos } from "@/data/mocks/work";
import { articles } from "@/data/articles";
import { siteConfig } from "@/lib/site";

/**
 * Generates `/sitemap.xml`. The service pages are derived from the content
 * source of truth so a new entry in `servicesContent` is listed automatically.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, changeFrequency: "monthly", priority: 1 },
    { url: `${siteConfig.url}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteConfig.url}/work`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteConfig.url}/short-film-challenge`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteConfig.url}/contact`, changeFrequency: "monthly", priority: 0.8 },
    ...["/about", "/blog", "/video-marketing-report"].map(path => ({ url: `${siteConfig.url}${path}` })),
    { url: `${siteConfig.url}/testimonials/trendloud` },
    ...workVideos.map(video => ({ url: `${siteConfig.url}/work/${video.slug}` })),
    ...articles.map(article => ({ url: `${siteConfig.url}/blog/${article.slug}` })),
    ...servicesContent.map((service) => ({
      url: `${siteConfig.url}/services/${service.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
