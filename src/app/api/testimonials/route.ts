import { COLLECTIONS } from "@/lib/collections";
import { createFirestoreCollectionHandlers } from "@/lib/firestore-crud";
import { testimonialSchema } from "@/lib/validators";

export const { GET, POST } = createFirestoreCollectionHandlers(
  COLLECTIONS.TESTIMONIALS,
  testimonialSchema
);
