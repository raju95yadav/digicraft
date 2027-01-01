import { COLLECTIONS } from "@/lib/collections";
import { createFirestoreCollectionHandlers } from "@/lib/firestore-crud";
import { blogPostSchema } from "@/lib/validators";

export const { GET, POST } = createFirestoreCollectionHandlers(
  COLLECTIONS.BLOG_POSTS,
  blogPostSchema
);
