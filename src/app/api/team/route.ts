import { createFirestoreCollectionHandlers } from "@/lib/firestore-crud";
import { teamMemberSchema } from "@/lib/validators";

export const { GET, POST } = createFirestoreCollectionHandlers(
  "team",
  teamMemberSchema,
  "order"
);
