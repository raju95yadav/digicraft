import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { NextResponse } from "next/server";
import type { ZodObject, ZodRawShape } from "zod";
import { requireAdminApi } from "@/lib/auth";
import { firestoreDb, isFirebaseConfigured } from "@/lib/firebase";

function firebaseNotConfiguredResponse() {
  return NextResponse.json(
    {
      success: false,
      error: "Firebase environment variables are not configured.",
    },
    { status: 503 }
  );
}

export function createFirestoreCollectionHandlers(
  collectionName: string,
  schema: ZodObject<ZodRawShape>,
  orderField = "createdAt"
) {
  async function GET() {
    if (!isFirebaseConfigured()) {
      return firebaseNotConfiguredResponse();
    }

    try {
      const ref = collection(firestoreDb, collectionName);
      const q = query(ref, orderBy(orderField, "desc"));
      const snapshot = await getDocs(q);
      const items = snapshot.docs.map((item) => ({
        id: item.id,
        _id: item.id,
        ...item.data(),
      }));
      return NextResponse.json({ success: true, data: items });
    } catch {
      return NextResponse.json(
        { success: false, error: `Failed to fetch ${collectionName} from Firestore.` },
        { status: 500 }
      );
    }
  }

  async function POST(request: Request) {
    const authError = await requireAdminApi();
    if (authError) return authError;

    if (!isFirebaseConfigured()) {
      return firebaseNotConfiguredResponse();
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, error: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed.",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    try {
      const ref = collection(firestoreDb, collectionName);
      const docRef = await addDoc(ref, {
        ...parsed.data,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      return NextResponse.json(
        {
          success: true,
          data: { id: docRef.id, _id: docRef.id, ...parsed.data },
        },
        { status: 201 }
      );
    } catch {
      return NextResponse.json(
        { success: false, error: `Failed to create ${collectionName} record.` },
        { status: 500 }
      );
    }
  }

  return { GET, POST };
}

export function createFirestoreItemHandlers(
  collectionName: string,
  schema: ZodObject<ZodRawShape>
) {
  type RouteContext = { params: Promise<{ id: string }> };

  async function GET(_request: Request, context: RouteContext) {
    if (!isFirebaseConfigured()) {
      return firebaseNotConfiguredResponse();
    }

    const { id } = await context.params;
    try {
      const ref = doc(firestoreDb, collectionName, id);
      const snapshot = await getDoc(ref);
      if (!snapshot.exists()) {
        return NextResponse.json(
          { success: false, error: "Record not found." },
          { status: 404 }
        );
      }
      return NextResponse.json({
        success: true,
        data: { id: snapshot.id, _id: snapshot.id, ...snapshot.data() },
      });
    } catch {
      return NextResponse.json(
        { success: false, error: "Failed to fetch record." },
        { status: 500 }
      );
    }
  }

  async function PATCH(request: Request, context: RouteContext) {
    const authError = await requireAdminApi();
    if (authError) return authError;

    if (!isFirebaseConfigured()) {
      return firebaseNotConfiguredResponse();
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

    const parsed = schema.partial().safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed.",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    try {
      const ref = doc(firestoreDb, collectionName, id);
      const snapshot = await getDoc(ref);
      if (!snapshot.exists()) {
        return NextResponse.json(
          { success: false, error: "Record not found." },
          { status: 404 }
        );
      }

      await updateDoc(ref, {
        ...parsed.data,
        updatedAt: serverTimestamp(),
      });

      const updated = await getDoc(ref);
      return NextResponse.json({
        success: true,
        data: { id: updated.id, _id: updated.id, ...updated.data() },
      });
    } catch {
      return NextResponse.json(
        { success: false, error: "Failed to update record." },
        { status: 500 }
      );
    }
  }

  async function DELETE(_request: Request, context: RouteContext) {
    const authError = await requireAdminApi();
    if (authError) return authError;

    if (!isFirebaseConfigured()) {
      return firebaseNotConfiguredResponse();
    }

    const { id } = await context.params;
    try {
      const ref = doc(firestoreDb, collectionName, id);
      const snapshot = await getDoc(ref);
      if (!snapshot.exists()) {
        return NextResponse.json(
          { success: false, error: "Record not found." },
          { status: 404 }
        );
      }
      await deleteDoc(ref);
      return NextResponse.json({ success: true, message: "Record deleted." });
    } catch {
      return NextResponse.json(
        { success: false, error: "Failed to delete record." },
        { status: 500 }
      );
    }
  }

  return { GET, PATCH, DELETE };
}
