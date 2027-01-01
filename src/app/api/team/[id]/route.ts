import { COLLECTIONS } from "@/lib/collections";
import { createFirestoreItemHandlers } from "@/lib/firestore-crud";
import { teamMemberSchema } from "@/lib/validators";

export const { GET, PATCH, DELETE } = createFirestoreItemHandlers(
  COLLECTIONS.TEAM_MEMBERS,
  teamMemberSchema
);
