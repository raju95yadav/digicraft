import { createFirestoreItemHandlers } from "@/lib/firestore-crud";
import { productSchema } from "@/lib/validators";

export const { GET, PATCH, DELETE } = createFirestoreItemHandlers(
  "products",
  productSchema
);
