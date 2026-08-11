import { getOrFallback } from "@/lib/kv";
import fallback from "@/data/testimonials.json";
import type { Testimonial } from "@/types/testimonials";
import type { ITestimonialsService } from "./ITestimonialsService";

const testimonialsService: ITestimonialsService = {
  getAll(): Promise<Testimonial[]> {
    return getOrFallback<Testimonial[]>("testimonials", fallback as Testimonial[]);
  },
};

export default testimonialsService;
