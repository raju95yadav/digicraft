import { createItemHandlers } from "@/lib/crud-route";
import { serviceSchema } from "@/lib/validators";
import { ServiceModel } from "@/models/Service";

export const { GET, PATCH, DELETE } = createItemHandlers(
  ServiceModel,
  serviceSchema
);
