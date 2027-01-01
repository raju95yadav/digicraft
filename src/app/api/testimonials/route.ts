import { createCollectionHandlers } from "@/lib/crud-route";
import { testimonialSchema } from "@/lib/validators";
import { TestimonialModel } from "@/models/Testimonial";

export const { GET, POST } = createCollectionHandlers(
  TestimonialModel,
  testimonialSchema
);
