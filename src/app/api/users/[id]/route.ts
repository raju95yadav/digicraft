import { deleteDoc, doc, getDoc } from "firebase/firestore";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { COLLECTIONS } from "@/lib/collections";
import { firestoreDb, isFirebaseConfigured } from "@/lib/firebase";

type RouteContext = { params: Promise<{ id: string }> };

export async function DELETE(_request: Request, context: RouteContext) {
  const authError = await requireAdminApi();
  if (authError) return authError;

  if (!isFirebaseConfigured()) {
    return NextResponse.json(
      { success: false, error: "Firebase is not configured." },
      { status: 503 }
    );
  }

  const { id } = await context.params;
  try {
    const ref = doc(firestoreDb, COLLECTIONS.USERS, id);
    const snapshot = await getDoc(ref);
    if (!snapshot.exists()) {
      return NextResponse.json(
        { success: false, error: "User not found." },
        { status: 404 }
      );
    }
    await deleteDoc(ref);
    return NextResponse.json({ success: true, message: "Admin user deleted." });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to delete admin user." },
      { status: 500 }
    );
  }
}
