import { COLLECTIONS } from "@/lib/collections";
import { createFirestoreCollectionHandlers } from "@/lib/firestore-crud";
import { productSchema } from "@/lib/validators";

export const { GET, POST } = createFirestoreCollectionHandlers(
  COLLECTIONS.PRODUCTS,
  productSchema
);
