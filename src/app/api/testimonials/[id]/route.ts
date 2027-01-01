import { COLLECTIONS } from "@/lib/collections";
import { createFirestoreItemHandlers } from "@/lib/firestore-crud";
import { testimonialSchema } from "@/lib/validators";

export const { GET, PATCH, DELETE } = createFirestoreItemHandlers(
  COLLECTIONS.TESTIMONIALS,
  testimonialSchema
);
