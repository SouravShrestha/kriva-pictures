import { Suspense } from "react";
import Navbar from "@/components/nav/Navbar";
import PackageMain from "@/components/packages/PackageMain";
import packagesService from "@/api/packages/packagesService";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Packages",
  description:
    "Explore our flexible photography packages - baby sessions, maternity, newborn, family, and special occasions. All beautifully edited and delivered digitally.",
};

export default async function PackagesPage() {
  const packages = await packagesService.getPackages();

  return (
    <>
      <Navbar />
      <Suspense>
        <PackageMain packages={packages} />
      </Suspense>
    </>
  );
}
