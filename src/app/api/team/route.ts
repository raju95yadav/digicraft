import { createCollectionHandlers } from "@/lib/crud-route";
import { teamMemberSchema } from "@/lib/validators";
import { TeamMemberModel } from "@/models/TeamMember";

export const { GET, POST } = createCollectionHandlers(
  TeamMemberModel,
  teamMemberSchema,
  { order: 1, createdAt: -1 }
);
