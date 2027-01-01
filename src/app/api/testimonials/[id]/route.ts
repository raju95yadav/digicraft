import { createItemHandlers } from "@/lib/crud-route";
import { testimonialSchema } from "@/lib/validators";
import { TestimonialModel } from "@/models/Testimonial";

export const { GET, PATCH, DELETE } = createItemHandlers(
  TestimonialModel,
  testimonialSchema
);
