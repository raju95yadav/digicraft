import { createItemHandlers } from "@/lib/crud-route";
import { teamMemberSchema } from "@/lib/validators";
import { TeamMemberModel } from "@/models/TeamMember";

export const { GET, PATCH, DELETE } = createItemHandlers(
  TeamMemberModel,
  teamMemberSchema
);
