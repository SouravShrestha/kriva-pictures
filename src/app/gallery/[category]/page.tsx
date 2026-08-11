import Navbar from "@/components/nav/Navbar";
import bannerService from "@/api/banner/bannerService";
import galleryService from "@/api/gallery/galleryService";
import SplideGalleryBanner from "@/components/gallery/SplideGalleryBanner";
import GalleryMain from "@/components/gallery/GalleryMain";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  const slugs = await galleryService.getCategorySlugs();
  return slugs.map((slug) => ({ category: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = await galleryService.resolveCategoryBySlug(categorySlug);
  return {
    title: category?.name ?? "Gallery",
    description: `Browse ${category?.name ?? "gallery"} photos by Kriva Pictures.`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category: categorySlug } = await params;

  const [bannerImages, category, categories] = await Promise.all([
    bannerService.fetchImageUrls("kp-gallery-banner"),
    galleryService.resolveCategoryBySlug(categorySlug),
    galleryService.resolveCategories(),
  ]);

  if (!category) notFound();

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex flex-col">
        <div className="w-full relative">
          <SplideGalleryBanner images={bannerImages} />
        </div>
        <GalleryMain categories={categories} initialCategorySlug={categorySlug} />
      </div>
    </>
  );
}
