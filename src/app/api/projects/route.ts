import { createFirestoreCollectionHandlers } from "@/lib/firestore-crud";
import { projectSchema } from "@/lib/validators";

export const { GET, POST } = createFirestoreCollectionHandlers(
  "projects",
  projectSchema
);
