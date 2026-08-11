import type { MetadataRoute } from "next";
import galleryService from "@/api/gallery/galleryService";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://krivapictures.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${BASE_URL}/gallery`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/packages`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/faq`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
  ];

  const categorySlugs = await galleryService.getCategorySlugs();
  const eventSlugGroups = await Promise.all(
    categorySlugs.map((slug) => galleryService.getEventSlugs(slug))
  );

  const galleryRoutes: MetadataRoute.Sitemap = categorySlugs.flatMap((catSlug, i) => [
    {
      url: `${BASE_URL}/gallery/${catSlug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    ...eventSlugGroups[i].map((e) => ({
      url: `${BASE_URL}/gallery/${e.category}/${e.event}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ]);

  return [...staticRoutes, ...galleryRoutes];
}
