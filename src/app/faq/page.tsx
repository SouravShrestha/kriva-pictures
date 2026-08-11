import Navbar from "@/components/nav/Navbar";
import FaqMain from "@/components/faq/FaqMain";
import faqService from "@/api/faq/faqService";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Find answers to frequently asked questions about Kriva Pictures photography sessions, pricing, and booking.",
};

export default async function FaqPage() {
  const categories = await faqService.getCategories();

  return (
    <>
      <Navbar />
      <FaqMain categories={categories} />
    </>
  );
}
