import { getPackageIcon } from "@/utils/packageIconMapping";
import type { Package } from "@/types/packages";

interface MenuCardProps {
  pkg: Package;
  isActive: boolean;
  onClick: () => void;
}

const MenuCard = ({ pkg, isActive, onClick }: MenuCardProps) => {
  const { icon: Icon, className: iconClassName } = getPackageIcon(pkg.id);

  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-1 md:gap-2 rounded-full border-[1.5px] pl-2 pr-4 py-1.5 md:py-1.5 transition-all duration-300 cursor-pointer ${
        isActive
          ? "bg-btnBg border-btnBg text-btnText"
          : "bg-cardBg border-borderLight text-mainText hover:border-borderColor"
      }`}
    >
      <span
        className={`flex items-center justify-center h-6 w-6 rounded-full shrink-0`}
      >
        <Icon
          className={`shrink-0 ${iconClassName ?? ""}`}
          color={isActive ? "currentColor" : "currentColor"}
        />
      </span>
      <h3 className="font-ubermove tracking-wide text-[0.75rem] md:text-[0.9rem] font-bold whitespace-nowrap">
        {pkg.name}
      </h3>
    </button>
  );
};

export default MenuCard;
