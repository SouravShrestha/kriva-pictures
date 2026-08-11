import type { Package, Addon } from "@/types/packages";

export interface IPackagesService {
  getPackages(): Promise<Package[]>;
  getAddons(): Promise<Addon[]>;
}
