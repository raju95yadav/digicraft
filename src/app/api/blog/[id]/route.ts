import { COLLECTIONS } from "@/lib/collections";
import { createFirestoreItemHandlers } from "@/lib/firestore-crud";
import { blogPostSchema } from "@/lib/validators";

export const { GET, PATCH, DELETE } = createFirestoreItemHandlers(
  COLLECTIONS.BLOG_POSTS,
  blogPostSchema
);
