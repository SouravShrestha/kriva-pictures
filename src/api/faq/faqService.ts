import { getOrFallback } from "@/lib/kv";
import fallback from "@/data/faqs.json";
import type { FaqCategory } from "@/types/faq";
import type { IFaqService } from "./IFaqService";

const faqService: IFaqService = {
  getCategories(): Promise<FaqCategory[]> {
    return getOrFallback<FaqCategory[]>("faqs", fallback as FaqCategory[]);
  },
};

export default faqService;
