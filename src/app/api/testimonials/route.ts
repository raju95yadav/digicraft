import { createFirestoreCollectionHandlers } from "@/lib/firestore-crud";
import { testimonialSchema } from "@/lib/validators";

export const { GET, POST } = createFirestoreCollectionHandlers(
  "testimonials",
  testimonialSchema
);
