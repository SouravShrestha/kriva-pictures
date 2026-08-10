import texts from "@/resources/texts";
import ImagePlaceholder from "@/components/shared/ImagePlaceholder";
import { withCloudinaryOptimization } from "@/utils/cloudinaryUtils";

interface SectionFourProps {
  imageUrl4a: string | null;
  imageUrl4b: string | null;
}

const SectionFour = ({ imageUrl4a, imageUrl4b }: SectionFourProps) => {
  return (
    <section className="w-full flex flex-col mt-48 px-6 md:px-16 max-w-5xl mx-auto md:mb-24 mb-10">
      <div className="flex flex-col md:flex-row items-center md:items-center gap-10 md:gap-20">
        <div className="relative md:w-64 h-64 w-64 md:h-64">
          {imageUrl4a ? (
            <img
              src={withCloudinaryOptimization(imageUrl4a)}
              alt="Photography"
              loading="lazy"
              className="object-cover w-full h-full rounded-full relative z-10"
            />
          ) : (
            <div className="w-full h-full bg-cardBg absolute top-0 rounded-full">
              <ImagePlaceholder />
            </div>
          )}
        </div>
        <div className="flex flex-col items-center md:items-start text-center md:text-left w-full md:w-2/3">
          <h2 className="font-ubermove text-3xl md:text-5xl text-mainText mb-6">
            {texts.sectionFour.aboutMe}
          </h2>
          <div className="font-ubermove text-lg text-mainText mb-8 tracking-wider">
            {texts.sectionFour.subtitle}
          </div>
          {texts.sectionFour.paragraphs.map((p, i) => (
            <p
              key={i}
              className={`text-justify font-almarai text-base text-mainText tracking-wide leading-7${i > 0 ? " mt-4" : ""}`}
            >
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SectionFour;
