import { MaternityIcon } from "@/components/icons/MaternityIcon";
import { NewbornIcon } from "@/components/icons/NewbornIcon";
import { MaternityNewbornIcon } from "@/components/icons/MaternityNewbornIcon";
import { FamilyIcon } from "@/components/icons/FamilyIcon";
import { EventsIcon } from "@/components/icons/EventsIcon";
import { CameraIcon } from "@/components/icons/CameraIcon";
import type { IconComponent } from "@/utils/iconMapping";

export interface PackageIconConfig {
  icon: IconComponent;
  /** Tailwind size classes for this icon, e.g. "w-4 h-4". Customize per icon here. */
  className?: string;
}

const defaultIconClassName = "w-3 h-3 md:w-4 md:h-4";

const packageIconMapping: Record<string, PackageIconConfig> = {
  "maternity-signature": { icon: MaternityIcon, className: "w-4 h-4 md:w-5 md:h-5" },
  "newborn-signature": { icon: NewbornIcon, className: "w-4 h-4 md:w-5 md:h-5" },
  "maternity-newborn-combo": { icon: MaternityNewbornIcon, className: "w-4 h-4 md:w-5 md:h-5" },
  "family-session": { icon: FamilyIcon, className: "w-4 h-4 md:w-5 md:h-5" },
  events: { icon: EventsIcon, className: "w-3 h-3 md:w-4 md:h-4" },
};

export function getPackageIcon(packageId: string): PackageIconConfig {
  return packageIconMapping[packageId] ?? { icon: CameraIcon, className: defaultIconClassName };
}
