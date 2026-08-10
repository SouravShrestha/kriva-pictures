import type { SVGProps } from "react";
import { ClockIcon } from "@/components/icons/ClockIcon";
import { CameraIcon } from "@/components/icons/CameraIcon";
import { ClicksIcon } from "@/components/icons/ClicksIcon";
import { DriveIcon } from "@/components/icons/DriveIcon";
import { OutfitIcon } from "@/components/icons/OutfitIcon";
import { PropsIcon } from "@/components/icons/PropsIcon";
import { PeopleIcon } from "@/components/icons/PeopleIcon";
import { SafetyIcon } from "@/components/icons/SafetyIcon";
import { CakeIcon } from "@/components/icons/CakeIcon";
import { PortraitIcon } from "@/components/icons/PortraitIcon";
import { PictureIcon } from "@/components/icons/PictureIcon";

export type IconComponent = (props: SVGProps<SVGSVGElement> & { color?: string }) => React.JSX.Element;

const iconMapping: Record<string, IconComponent> = {
  time: ClockIcon,
  camera: CameraIcon,
  clicks: ClicksIcon,
  images: PictureIcon,
  drive: DriveIcon,
  outfit: OutfitIcon,
  props: PropsIcon,
  people: PeopleIcon,
  safety: SafetyIcon,
  cake: CakeIcon,
  portrait: PortraitIcon,
};

export function getIcon(iconName: string): IconComponent {
  return iconMapping[iconName] ?? ClockIcon;
}

export function getAvailableIcons(): string[] {
  return Object.keys(iconMapping);
}
