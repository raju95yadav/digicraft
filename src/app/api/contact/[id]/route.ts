import {
  deleteDoc,
  doc,
  getDoc,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi } from "@/lib/auth";
import { COLLECTIONS } from "@/lib/collections";
import { firestoreDb, isFirebaseConfigured } from "@/lib/firebase";

const COLLECTION = COLLECTIONS.CONTACT_MESSAGES;

const statusSchema = z.object({
  status: z.enum(["new", "reviewed", "replied"]),
});

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  const authError = await requireAdminApi();
  if (authError) return authError;

  if (!isFirebaseConfigured()) {
    return NextResponse.json(
      { success: false, error: "Firebase is not configured." },
      { status: 503 }
    );
  }

  const { id } = await context.params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = statusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: "Invalid status value." },
      { status: 400 }
    );
  }

  try {
    const ref = doc(firestoreDb, COLLECTION, id);
    const snapshot = await getDoc(ref);
    if (!snapshot.exists()) {
      return NextResponse.json(
        { success: false, error: "Message not found." },
        { status: 404 }
      );
    }

    await updateDoc(ref, {
      status: parsed.data.status,
      updatedAt: serverTimestamp(),
    });
    const updated = await getDoc(ref);
    return NextResponse.json({
      success: true,
      data: { id: updated.id, _id: updated.id, ...updated.data() },
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to update message status." },
      { status: 500 }
    );
  }
}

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
    const ref = doc(firestoreDb, COLLECTION, id);
    const snapshot = await getDoc(ref);
    if (!snapshot.exists()) {
      return NextResponse.json(
        { success: false, error: "Message not found." },
        { status: 404 }
      );
    }
    await deleteDoc(ref);
    return NextResponse.json({ success: true, message: "Message deleted." });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to delete message." },
      { status: 500 }
    );
  }
}
