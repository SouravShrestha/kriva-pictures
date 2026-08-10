"use client";

import { useRef, useEffect } from "react";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import ImagePlaceholder from "@/components/shared/ImagePlaceholder";
import { withCloudinaryOptimization } from "@/utils/cloudinaryUtils";

interface SectionOneCarouselProps {
  images: (string | null)[];
}

const SectionOneCarousel = ({ images }: SectionOneCarouselProps) => {
  const validImages = images.filter((img): img is string => img !== null);
  const splideRef = useRef<{ splide?: { go: (index: number) => void } }>(null);

  // Scroll carousel once on mount to ensure all images load properly
  useEffect(() => {
    if (splideRef.current && validImages.length > 1) {
      const timeout = setTimeout(() => {
        splideRef.current?.splide?.go(1);
      }, 1000);

      return () => clearTimeout(timeout);
    }
  }, [validImages.length]);

  if (validImages.length === 0) {
    return (
      <div className="w-full h-[90%] bg-colorSecondary flex items-center justify-center">
        <ImagePlaceholder />
      </div>
    );
  }

  return (
    <div className="section-one-carousel w-full h-[90%]">
      <Splide
        className="splideHome"
        key={validImages.length}
        ref={splideRef}
        options={{
          type: "loop",
          focus: "center",
          pauseOnFocus: false,
          pauseOnHover: false,
          autoplay: validImages.length > 1,
          interval: 5000,
          autoWidth: true,
          gap: "0px",
          padding: "10%",
          arrows: false,
          pagination: false,
          drag: true,
          breakpoints: {
            1440: { padding: "15%" },
            1280: { padding: "5%" },
            1024: { padding: "0%" },
            768: { padding: "0%" },
          },
        }}
        aria-label="Featured photography moments"
      >
        {validImages.map((img, idx) => (
          <SplideSlide key={idx} style={{ width: "auto" }}>
            <div className="relative h-full w-auto overflow-hidden">
              <img
                src={withCloudinaryOptimization(img)}
                alt={`Kriva Pictures highlight ${idx + 1}`}
                loading={idx === 0 ? "eager" : "lazy"}
                className="carousel-slide-img transition-all duration-2000 h-full w-auto object-contain relative z-10"
              />
              <div className="h-full w-full absolute top-0 bg-colorSecondary">
                <ImagePlaceholder />
              </div>
              <div className="carousel-inactive-overlay absolute inset-0 z-20 pointer-events-none" />
            </div>
          </SplideSlide>
        ))}
      </Splide>
    </div>
  );
};

export default SectionOneCarousel;
