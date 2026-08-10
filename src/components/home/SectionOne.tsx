import Image from "next/image";
import Link from "next/link";
import texts from "@/resources/texts";
import { withCloudinaryOptimization } from "@/utils/cloudinaryUtils";
import { SquigglyLineIcon } from "@/components/icons/SquigglyLineIcon";
import ArrowIcon from "../icons/ArrowIcon";
import ImagePlaceholder from "@/components/shared/ImagePlaceholder";

interface SectionOneProps {
  images: (string | null)[];
}

const SectionOne = ({ images }: SectionOneProps) => {
  const [img1, img2, img3] = images;

  return (
    <section className="w-full flex flex-col md:flex-row items-center justify-between px-6 sm:px-8 md:px-36 gap-10 md:gap-16 mt-10 md:mt-0">
      {/* Left Content */}
      <div className="flex flex-col items-start justify-center w-full max-w-lg">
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
      <div className="w-full md:w-[45%] h-[380px] sm:h-[460px] md:h-[calc(100vh-80px-52px)] pt-6 pb-10 px-2 sm:px-6 md:px-10">
        <div className="w-full h-1/2 flex gap-2 justify-end">
          {img1 && (
            <div className="relative w-1/3 h-[70%] mr-2 self-end">
              <Image
                src={withCloudinaryOptimization(img1)}
                alt="Featured photo 1"
                fill
                className="object-cover rounded-md z-10"
              />
              <div className="w-full h-full bg-cardBg absolute top-0 rounded-md">
                <ImagePlaceholder />
              </div>
            </div>
          )}
          {img2 && (
            <div className="relative w-2/3 h-full">
              <Image
                src={withCloudinaryOptimization(img2)}
                alt="Featured photo 2"
                fill
                className="object-cover rounded-md z-10"
              />
              <div className="w-full h-full bg-cardBg absolute top-0 rounded-md">
                <ImagePlaceholder />
              </div>
            </div>
          )}
        </div>
        <div className="relative w-full h-[40%] p-2 mt-4">
          {img3 && (
            <>
              <Image
                src={withCloudinaryOptimization(img3)}
                alt="Featured photo 1"
                fill
                className="object-cover rounded-md z-10"
              />
              <div className="w-full h-full bg-cardBg absolute top-0 rounded-md">
                <ImagePlaceholder />
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default SectionOne;
