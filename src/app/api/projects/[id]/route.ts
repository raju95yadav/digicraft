import { COLLECTIONS } from "@/lib/collections";
import { createFirestoreItemHandlers } from "@/lib/firestore-crud";
import { projectSchema } from "@/lib/validators";

export const { GET, PATCH, DELETE } = createFirestoreItemHandlers(
  COLLECTIONS.PROJECTS,
  projectSchema
);
