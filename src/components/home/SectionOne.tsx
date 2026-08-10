import Link from "next/link";
import texts from "@/resources/texts";
import { SquigglyLineIcon } from "@/components/icons/SquigglyLineIcon";
import ArrowIcon from "../icons/ArrowIcon";
import SectionOneCarousel from "@/components/home/SectionOneCarousel";
import ImagePlaceholder from "../shared/ImagePlaceholder";

interface SectionOneProps {
  images: (string | null)[];
}

const SectionOne = ({ images }: SectionOneProps) => {
  return (
    <section className="w-full flex flex-col md:flex-row items-center justify-between md:px-32 gap-10 md:gap-16 mt-10 md:mt-0">
      {/* Left Content */}
      <div className="flex flex-col items-start justify-center px-6 md:px-0">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-ubermove tracking-wide">
          {texts.sectionOne.headingAccent}
        </h1>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-ubermove tracking-wide md:mt-4 mt-2">
          {texts.sectionOne.headingLine1}
        </h1>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-ubermove tracking-wide md:mt-4 mt-2">
          {texts.sectionOne.headingLine2}
        </h1>

        {/* Squiggly line SVG */}
        <SquigglyLineIcon className="mt-1 md:mt-2 w-32 sm:w-48 md:w-64 h-4 sm:h-5 md:h-6 ml-8 sm:ml-20 md:ml-40" />

        <p className="mt-8 text-base md:text-lg text-secondaryText leading-relaxed max-w-sm">
          {texts.sectionOne.description}
        </p>

        <Link href="/contact" className="mt-10">
          <button className="bg-btnBg text-btnText pl-8 pr-8 py-3 text-sm font-bold font-ubermove tracking-wide hover:opacity-90 transition-colors rounded-md flex items-center">
            {texts.sectionOne.button}
            <ArrowIcon className="h-2.5 ml-2 mt-[1.2px]" />
          </button>
        </Link>
      </div>

      {/* Right Image Grid */}
      <div className="w-full md:w-full h-[380px] md:h-[calc(100vh-80px-52px)] pt-6 pb-10 flex items-center justify-center overflow-hidden md:ml-10">
        <SectionOneCarousel images={images} />
      </div>
    </section>
  );
};

export default SectionOne;
