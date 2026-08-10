"use client";

import { useEffect, useState, useCallback } from "react";
import quoteIcon from "@/assets/icons/quote.png";
import type { Testimonial } from "@/types/testimonials";
import ImagePlaceholder from "@/components/shared/ImagePlaceholder";
import { withCloudinaryOptimization } from "@/utils/cloudinaryUtils";
import { QuoteIcon } from "../icons/QuoteIcon";
import ArrowIcon from "@/components/icons/ArrowIcon";

interface SectionThreeProps {
  testimonials: Testimonial[];
  imageUrl: string | null;
}

const EMPTY_TESTIMONIAL: Testimonial = {
  heading: "",
  details: "",
  name: "",
  occasion: "",
  image_url: "",
};

const SectionThree = ({ testimonials, imageUrl }: SectionThreeProps) => {
  const [current, setCurrent] = useState(0);

  const handlePrevious = useCallback(() => {
    if (testimonials.length === 0) return;
    setCurrent((prev) => (prev > 0 ? prev - 1 : testimonials.length - 1));
  }, [testimonials.length]);

  const handleNext = useCallback(() => {
    if (testimonials.length === 0) return;
    setCurrent((prev) => (prev < testimonials.length - 1 ? prev + 1 : 0));
  }, [testimonials.length]);

  const testimonial = testimonials[current] ?? EMPTY_TESTIMONIAL;

  return (
    <section className="w-full flex flex-col items-center justify-center mt-20">
      <div className="flex-row flex items-center gap-4 md:gap-8 justify-center w-[90%] md:w-3/4">
        <button
          className="md:flex flex-row items-center gap-2 text-mainText text-lg font-barlow mt-0 hidden group"
          onClick={handlePrevious}
          disabled={testimonials.length === 0}
          aria-label="Previous testimonial"
        >
          <ArrowIcon className="w-3 h-3 rotate-180 group-hover:-translate-x-1 transition-transform duration-300" />
          <div className="flex flex-col gap-1 ml-5">
            <span className="text-xs tracking-widest font-semibold">PR</span>
            <span className="text-xs tracking-widest font-semibold">EV</span>
          </div>
        </button>
        <div className="flex flex-col md:flex-row bg-cardBg max-w-5xl z-30 w-full md:h-[360px] rounded-md">
          <div className="flex-1 flex flex-col justify-center md:p-8 p-5 pt-8 items-center md:items-start h-[360px] md:h-[360px]">
            <div className="flex justify-between items-center w-full mb-6">
              <button
                className="md:hidden flex flex-row items-center gap-2 text-mainText text-lg font-barlow mt-0"
                onClick={handlePrevious}
                disabled={testimonials.length === 0}
                aria-label="Previous testimonial"
              >
                <ArrowIcon className="w-3 h-3 rotate-180" />
                <div className="flex flex-col gap-1 ml-5">
                  <span className="text-xs tracking-widest  font-ubermove font-bold">
                    PR
                  </span>
                  <span className="text-xs tracking-widest font-ubermove font-bold">
                    EV
                  </span>
                </div>
              </button>
              <QuoteIcon width={24} height={24}/>
              <button
                className="md:hidden flex flex-row items-center gap-2 text-mainText text-lg font-barlow mt-0"
                onClick={handleNext}
                disabled={testimonials.length === 0}
                aria-label="Next testimonial"
              >
                <div className="flex flex-col gap-1 mr-5">
                  <span className="text-xs tracking-widest font-ubermove font-bold">
                    NE
                  </span>
                  <span className="text-xs tracking-widest font-ubermove font-bold">
                    XT
                  </span>
                </div>
                <ArrowIcon className="w-3 h-3" />
              </button>
            </div>
            <div className="font-ubermove text-xl md:text-2xl text-mainText mt-6 mb-10 md:mt-4 md:mb-6 tracking-wide leading-snug text-center md:text-left">
              {testimonial.heading}
            </div>
            <div className="font-almarai text-base text-mainText tracking-wide leading-relaxed text-center md:text-left mb-6">
              {testimonial.details}
            </div>
          </div>
          <div className="flex-1 flex md:flex-row flex-col items-center justify-end relative">
            {testimonial.image_url && (
              <div className="relative w-full md:w-[360px] md:min-w-[360px]">
                <img
                  src={testimonial.image_url}
                  alt="testimonial event"
                  className="w-full md:w-[360px] md:min-w-[360px] object-cover object-center h-[360px] md:h-[360px] z-20 relative md:rounded-r-md rounded-b-md"
                />
                <div className="absolute w-full md:w-[360px] md:min-w-[360px] object-cover object-center h-[360px] md:h-[360px] top-0 z-10 bg-colorSecondary md:rounded-r-md rounded-b-md">
                  <ImagePlaceholder />
                </div>
              </div>
            )}
          </div>
        </div>
        <button
          className="md:flex flex-row items-center gap-2 text-mainText text-lg font-barlow mt-0 hidden group"
          onClick={handleNext}
          disabled={testimonials.length === 0}
          aria-label="Next testimonial"
        >
          <div className="flex flex-col gap-1 mr-5">
            <span className="text-xs tracking-widest font-semibold">NE</span>
            <span className="text-xs tracking-widest font-semibold">XT</span>
          </div>
          <ArrowIcon className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>
    </section>
  );
};

export default SectionThree;
