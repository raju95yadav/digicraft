import { COLLECTIONS } from "@/lib/collections";
import { createFirestoreCollectionHandlers } from "@/lib/firestore-crud";
import { teamMemberSchema } from "@/lib/validators";

export const { GET, POST } = createFirestoreCollectionHandlers(
  COLLECTIONS.TEAM_MEMBERS,
  teamMemberSchema,
  "order"
);
