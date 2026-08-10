"use client";

import { useRef, useState } from "react";
import type { GalleryCategory } from "@/types/gallery";
import SubfolderCard from "./SubfolderCard";

interface GalleryMainProps {
  categories: GalleryCategory[];
  initialCategorySlug?: string;
}

const GalleryMain = ({ categories, initialCategorySlug }: GalleryMainProps) => {
  const [activeTab, setActiveTab] = useState<string>(
    initialCategorySlug ?? categories[0]?.slug ?? ""
  );
  const tabsRef = useRef<HTMLDivElement>(null);

  const activeCategory = categories.find((c) => c.slug === activeTab);
  const subfolders = activeCategory?.events ?? [];

  const handleTabClick = (slug: string) => {
    setActiveTab(slug);
    if (tabsRef.current) {
      const top =
        tabsRef.current.getBoundingClientRect().top + window.scrollY + 10;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-mainBg">
      {/* ── Category Tab Bar ── */}
      {categories.length > 0 && (
        <div ref={tabsRef} className="px-6 md:px-16 pt-12 pb-10">
          {/* Eyebrow label */}
          <p className="font-ubermove text-xs tracking-widest uppercase text-secondaryText mb-6 text-center">
            Browse by collection
          </p>

          {/* Tabs */}
          <div className="flex justify-center gap-3 flex-wrap">
            {categories.map((tab) => {
              const isActive = activeTab === tab.slug;
              return (
                <button
                  key={tab.slug}
                  onClick={() => handleTabClick(tab.slug)}
                  title={tab.name}
                  className={`relative px-6 py-2.5 rounded-full border-[1.5px] font-ubermove text-sm tracking-wide font-bold transition-all duration-300 ${
                    isActive
                      ? "bg-btnBg text-btnText border-btnBg"
                      : "bg-cardBg text-mainText border-borderLight hover:border-borderColor"
                  }`}
                >
                  {tab.name.charAt(0).toUpperCase() +
                    tab.name.slice(1).toLowerCase()}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Event Grid ── */}
      <div className="px-6 md:px-12 lg:px-16 pb-24 mt-8">
        {subfolders.length === 0 ? (
          <div className="flex items-center justify-center py-32">
            <p className="font-ubermove text-secondaryText tracking-wide">
              No sessions in this collection yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 rg:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
            {subfolders.map((event) => (
              <SubfolderCard
                key={event.slug}
                event={event}
                categorySlug={activeCategory?.slug ?? ""}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default GalleryMain;
