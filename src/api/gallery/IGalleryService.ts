import type { GalleryCategory, GalleryEvent } from "@/types/gallery";

export interface IGalleryService {
  getCategorySlugs(): Promise<string[]>;
  getEventSlugs(categorySlug: string): Promise<{ category: string; event: string }[]>;
  resolveCategories(): Promise<GalleryCategory[]>;
  resolveCategoryBySlug(categorySlug: string): Promise<GalleryCategory | null>;
  resolveEventBySlug(categorySlug: string, eventSlug: string): Promise<GalleryEvent | null>;
  getEventImages(categorySlug: string, eventSlug: string): Promise<string[]>;
}
