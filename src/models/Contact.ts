import type { ContactPayload } from "@/types";

export interface ContactDocument extends ContactPayload {
  id: string;
  status: "new" | "reviewed" | "replied";
  createdAt: Date;
}

export const CONTACT_COLLECTION = "contacts";
