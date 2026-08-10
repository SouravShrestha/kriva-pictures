import Link from "next/link";
import ArrowIcon from "@/components/icons/ArrowIcon";

interface GalleryHeaderProps {
  backHref: string;
  backLabel: string;
  title: string;
  subtitle?: string;
}

const GalleryHeader = ({ backHref, backLabel, title, subtitle }: GalleryHeaderProps) => {
  return (
    <div className="flex flex-col items-start px-6 md:px-16 pt-14 pb-10">
      <Link
        href={backHref}
        className="group inline-flex items-center gap-2 font-ubermove text-sm tracking-widest text-secondaryText hover:text-mainText transition-colors mb-12 md:mb-16"
      >
        <ArrowIcon className="w-3 h-3 rotate-180 transition-transform duration-300 group-hover:-translate-x-1" />
        {backLabel}
      </Link>

      <h1 className="font-ubermove text-4xl md:text-5xl text-mainText tracking-wide">
        {title}
      </h1>

      {subtitle && (
        <p className="mt-3 font-ubermove text-sm md:text-sm tracking-widest text-secondaryText">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default GalleryHeader;
