import imagesService from "@/api/images/imagesService";
import SectionOne from "@/components/home/SectionOne";
import SectionTwo from "@/components/home/SectionTwo";
import SectionThree from "@/components/home/SectionThree";
import SectionFour from "@/components/home/SectionFour";
import MovingTextBanner from "@/components/shared/MovingTextBanner";
import Navbar from "@/components/nav/Navbar";
import testimonialsData from "@/data/testimonials.json";
import sectionImageTags from "@/data/images.json";
import type { Testimonial } from "@/types/testimonials";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kriva Pictures - Professional Photography ACT",
  description:
    "Welcome to Kriva Pictures. We capture your most special celebrations and moments beautifully.",
};

export default async function HomePage() {
  const tags = sectionImageTags.sectionImages;

  const [
    section1a,
    section1b,
    section1c,
    section2a,
    section2b,
    section2c,
    section3a,
    section4a,
    section4b,
    slideNav,
  ] = await Promise.all([
    imagesService.getFirstImageByTag(tags.section1a),
    imagesService.getFirstImageByTag(tags.section1b),
    imagesService.getFirstImageByTag(tags.section1c),
    imagesService.getFirstImageByTag(tags.section2a),
    imagesService.getFirstImageByTag(tags.section2b),
    imagesService.getFirstImageByTag(tags.section2c),
    imagesService.getFirstImageByTag(tags.section3a),
    imagesService.getFirstImageByTag(tags.section4a),
    imagesService.getFirstImageByTag(tags.section4b),
    imagesService.getFirstImageByTag(tags.slideNav),
  ]);

  const section2Images = [section2a, section2b, section2c].filter(
    (u): u is string => u !== null,
  );
  const testimonials = testimonialsData as Testimonial[];

  return (
    <div className="">
      <Navbar navImageUrl={slideNav} />
      <div className="bg-mainBg text-mainText relative flex flex-col">
        <SectionOne images={[section1a, section1b, section1c]} />
        <MovingTextBanner />
        <SectionTwo images={section2Images} />
        <SectionThree testimonials={testimonials} imageUrl={section3a} />
        <SectionFour imageUrl4a={section4a} imageUrl4b={section4b} />
      </div>
    </div>
  );
}
