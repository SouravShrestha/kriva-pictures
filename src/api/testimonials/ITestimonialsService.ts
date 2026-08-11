import type { Testimonial } from "@/types/testimonials";

export interface ITestimonialsService {
  getAll(): Promise<Testimonial[]>;
}
