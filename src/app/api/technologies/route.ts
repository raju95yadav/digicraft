import { COLLECTIONS } from "@/lib/collections";
import { createFirestoreCollectionHandlers } from "@/lib/firestore-crud";
import { technologySchema } from "@/lib/validators";

export const { GET, POST } = createFirestoreCollectionHandlers(
  COLLECTIONS.TECHNOLOGIES,
  technologySchema
);
