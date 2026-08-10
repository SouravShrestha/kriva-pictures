import Image from "next/image";
import Link from "next/link";
import texts from "@/resources/texts";
import ImagePlaceholder from "@/components/shared/ImagePlaceholder";
import { withCloudinaryOptimization } from "@/utils/cloudinaryUtils";
import ArrowIcon from "@/components/icons/ArrowIcon";

interface SectionTwoProps {
  images: string[];
}

const SectionTwo = ({ images }: SectionTwoProps) => {
  return (
    <section className="w-full md:mt-[72px] mt-[32px]">
      <div className="mx-auto flex flex-col md:flex-row">
        {texts.sectionTwo.services.map((s, i) => (
          <Link
            key={i}
            href={`/packages?package=${encodeURIComponent(s.packageId)}`}
            className="flex flex-col items-center px-8 py-10 flex-1"
          >
            <div className="relative h-48 w-full md:w-64 max-w-80 rounded-md mb-8">
              {images[i] ? (
                <Image
                  src={withCloudinaryOptimization(images[i])}
                  alt={s.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 256px"
                  className="object-cover z-10 rounded-md max-w-96 self-end"
                />
              ) : (
                <div className="w-full h-full bg-cardBg absolute top-0 rounded-md">
                  <ImagePlaceholder />
                </div>
              )}
            </div>
            <h2 className="font-ubermove text-lg mb-6 text-center">{s.title}</h2>
            <p className="font-almarai leading-7 text-base text-justify text-mainText max-w-xs">
              {s.desc}
            </p>
          </Link>
        ))}
      </div>
      <div className="w-full flex justify-end items-center md:px-20 px-6 md:pb-16 md:pt-10 pt-8 pb-12">
        <Link
          href="/packages"
          className="flex items-center gap-3 text-mainText md:text-[1.25rem] text-[1.10rem] font-ubermove  tracking-wide hover:underline cursor-pointer"
        >
          <span className="flex gap-2 text-mainText font-barlow tracking-widest text-base group hover:underline items-center">
            {texts.sectionTwo.button}
            <ArrowIcon className="h-2.5 ml-2 mt-1" />
          </span>
        </Link>
      </div>
    </section>
  );
};

export default SectionTwo;
