import { getOrFallback } from "@/lib/kv";
import fallbackPackages from "@/data/packages.json";
import fallbackAddons from "@/data/addons.json";
import type { Package, Addon } from "@/types/packages";
import type { IPackagesService } from "./IPackagesService";

const packagesService: IPackagesService = {
  getPackages(): Promise<Package[]> {
    return getOrFallback<Package[]>("packages", fallbackPackages as Package[]);
  },

  getAddons(): Promise<Addon[]> {
    return getOrFallback<Addon[]>("addons", fallbackAddons as Addon[]);
  },
};

export default packagesService;
