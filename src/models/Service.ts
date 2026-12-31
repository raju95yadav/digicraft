import type { ServiceItem } from "@/types";

export interface ServiceDocument extends ServiceItem {
  createdAt: Date;
  updatedAt: Date;
}

export const SERVICE_COLLECTION = "services";
