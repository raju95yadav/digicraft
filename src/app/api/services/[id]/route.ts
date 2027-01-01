import { createFirestoreItemHandlers } from "@/lib/firestore-crud";
import { serviceSchema } from "@/lib/validators";

export const { GET, PATCH, DELETE } = createFirestoreItemHandlers(
  "services",
  serviceSchema
);
