import { createFirestoreItemHandlers } from "@/lib/firestore-crud";
import { teamMemberSchema } from "@/lib/validators";

export const { GET, PATCH, DELETE } = createFirestoreItemHandlers(
  "team",
  teamMemberSchema
);
