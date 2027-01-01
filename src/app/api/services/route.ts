import { createFirestoreCollectionHandlers } from "@/lib/firestore-crud";
import { serviceSchema } from "@/lib/validators";

export const { GET, POST } = createFirestoreCollectionHandlers(
  "services",
  serviceSchema
);
