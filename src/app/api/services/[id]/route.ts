import { COLLECTIONS } from "@/lib/collections";
import { createFirestoreItemHandlers } from "@/lib/firestore-crud";
import { serviceSchema } from "@/lib/validators";

export const { GET, PATCH, DELETE } = createFirestoreItemHandlers(
  COLLECTIONS.SERVICES,
  serviceSchema
);
