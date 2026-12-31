import type { TestimonialItem } from "@/types";

export interface TestimonialDocument extends TestimonialItem {
  createdAt: Date;
  updatedAt: Date;
}

export const TESTIMONIAL_COLLECTION = "testimonials";
