"use client";

import { useState, useEffect, useCallback } from "react";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import { formatEventDate } from "@/utils/dateUtils";
import ImagePlaceholder from "@/components/shared/ImagePlaceholder";
import ArrowIcon from "@/components/icons/ArrowIcon";
import { withCloudinaryOptimization } from "@/utils/cloudinaryUtils";
import type { GalleryEvent } from "@/types/gallery";
import GalleryHeader from "./GalleryHeader";
import { CrossIcon } from "../icons/CrossIcon";

interface GalleryViewProps {
  event: GalleryEvent;
  images: string[];
  categorySlug: string;
}

const GalleryView = ({ event, images, categorySlug }: GalleryViewProps) => {
  const eventDateStr = formatEventDate(event.date);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (idx: number) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);

  const goNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % images.length,
    );
  }, [images.length]);

  const goPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + images.length) % images.length,
    );
  }, [images.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };

    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, goNext, goPrev]);

  return (
    <>
      <div className="flex flex-col min-h-screen bg-mainBg pb-16">
        <GalleryHeader
          backHref={`/gallery/${categorySlug}`}
          backLabel="Back to gallery"
          title={event.name}
          subtitle={eventDateStr}
        />

        {images.length === 0 ? (
          <div className="flex justify-center items-center py-20 h-[40vh]">
            <p className="font-ubermove text-secondaryText tracking-wide">
              No images available for this event yet.
            </p>
          </div>
        ) : (
          <div className="px-6 md:px-12 lg:px-16 pt-12">
            <ResponsiveMasonry
              columnsCountBreakPoints={{ 350: 1, 900: 2, 1400: 3, 1800: 4 }}
            >
              <Masonry gutter="12px">
                {images.map((imgUrl, idx) =>
                  imgUrl ? (
                    <div
                      key={idx}
                      className="relative cursor-pointer group overflow-hidden"
                      onClick={() => openLightbox(idx)}
                    >
                      <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center bg-cardBg z-0 min-h-32 min-w-64">
                        <ImagePlaceholder />
                      </div>
                      <img
                        src={withCloudinaryOptimization(imgUrl)}
                        alt={`gallery-img-${idx}`}
                        loading="lazy"
                        className="relative z-10 transition-opacity duration-200 group-hover:opacity-85"
                        style={{ width: "100%", display: "block" }}
                      />
                    </div>
                  ) : null,
                )}
              </Masonry>
            </ResponsiveMasonry>
          </div>
        )}
      </div>

      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: "rgba(0,0,0,0.92)" }}
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-6 text-white text-4xl leading-none hover:opacity-70 transition-opacity z-10"
            aria-label="Close"
          >
            <CrossIcon color="#ffffff" width={24} height={24} />
          </button>

          {/* Counter */}
          <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 text-white/60 text-sm font-ubermove tracking-widest">
            {lightboxIndex + 1} of {images.length}
          </span>

          {/* Prev button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            className="absolute left-4 text-white hover:opacity-70 transition-opacity p-3 z-10"
            aria-label="Previous image"
          >
            <ArrowIcon className="w-8 h-4 rotate-180 text-white" />
          </button>

          {/* Image */}
          {images[lightboxIndex] && (
            <img
              src={withCloudinaryOptimization(images[lightboxIndex])}
              alt={`fullscreen-${lightboxIndex}`}
              loading="eager"
              className="max-h-[90vh] max-w-[90vw] object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          )}

          {/* Next button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            className="absolute right-4 text-white hover:opacity-70 transition-opacity p-3 z-10"
            aria-label="Next image"
          >
            <ArrowIcon className="w-8 h-4 text-white" />
          </button>
        </div>
      )}
    </>
  );
};

export default GalleryView;
