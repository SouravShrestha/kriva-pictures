import Link from "next/link";
import { getIcon } from "@/utils/iconMapping";
import ImagePlaceholder from "@/components/shared/ImagePlaceholder";
import ArrowIcon from "@/components/icons/ArrowIcon";
import type { Package } from "@/types/packages";

interface PackageCardProps {
  pkg: Package;
}

const PackageCard = ({ pkg }: PackageCardProps) => {
  return (
    <div className="w-full">
      <div className="bg-cardBg overflow-hidden rounded-md">
        <div className="relative">
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-cardBg">
            <ImagePlaceholder />
          </div>
          {pkg.image && (
            <img
              src={pkg.image}
              alt={pkg.name}
              className="relative w-full h-60 sm:h-72 md:h-[30rem] object-cover z-20"
            />
          )}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-6 py-4 sm:px-10 sm:py-6 z-30">
            <h2 className="text-2xl sm:text-3xl font-ubermove text-white mb-2 font-bold tracking-wide">{pkg.name}</h2>
          </div>
        </div>

        <div className="p-6 md:p-12">
          <div className="flex flex-col sm:flex-row items-start justify-between gap-6">
            <div className="flex items-end">
              <span className="text-4xl font-ubermove text-mainText tracking-wider font-bold">
                ${pkg.price_aud}
              </span>
              <span className="text-base tracking-wide font-ubermove text-mainText ml-2"> per session</span>
            </div>
            <Link
              href={`/contact?package=${encodeURIComponent(pkg.name)}`}
              className="w-full bg-btnBg sm:w-auto px-6 py-2.5 cursor-pointer transition-all duration-200 flex items-center justify-center gap-2 rounded-md text-btnText"
            >
              <span className="text-btnText font-ubermove tracking-wide text-sm font-bold">
                Book this session now
              </span>
              <ArrowIcon className="h-2.5 mt-[1.2px] ml-1" />
            </Link>
          </div>
          <div className="mt-6 md:mt-12">
            <h3 className="text-base font-ubermove tracking-wide text-mainText mb-6">
              What&apos;s included:
            </h3>
            <ul className="space-y-2 md:grid md:grid-cols-2 md:gap-x-6 md:w-[85%] md:gap-y-2.5 md:space-y-0">
              {pkg.includes.map((feature, idx) => {
                const Icon = getIcon(feature.icon);
                return (
                  <li key={idx} className="flex items-start">
                    <span className="text-mainText mr-2 mt-1">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-mainText font-almarai ml-1 text-base tracking-wide">{feature.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackageCard;
