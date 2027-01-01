import {
  addDoc,
  collection,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { firestoreDb, isFirebaseConfigured } from "@/lib/firebase";
import { contactSchema } from "@/lib/validators";

const COLLECTION = "contact_messages";

export async function GET() {
  const authError = await requireAdminApi();
  if (authError) return authError;

  if (!isFirebaseConfigured()) {
    return NextResponse.json(
      { success: false, error: "Firebase is not configured." },
      { status: 503 }
    );
  }

  try {
    const q = query(
      collection(firestoreDb, COLLECTION),
      orderBy("createdAt", "desc")
    );
    const snapshot = await getDocs(q);
    const messages = snapshot.docs.map((item) => ({
      id: item.id,
      _id: item.id,
      ...item.data(),
    }));
    return NextResponse.json({ success: true, data: messages });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to fetch contact messages from Firestore." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        success: false,
        error: "Please fix the highlighted fields before submitting.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  if (!isFirebaseConfigured()) {
    return NextResponse.json(
      {
        success: false,
        error: "Firebase is not configured in .env.local.",
      },
      { status: 503 }
    );
  }

  try {
    const docRef = await addDoc(collection(firestoreDb, COLLECTION), {
      ...parsed.data,
      email: parsed.data.email.toLowerCase(),
      status: "new",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return NextResponse.json(
      {
        success: true,
        message: "Thank you! Your inquiry has been received.",
        data: { id: docRef.id },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to save your inquiry to Firestore." },
      { status: 500 }
    );
  }
}
