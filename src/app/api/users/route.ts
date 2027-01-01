import {
  addDoc,
  collection,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  where,
} from "firebase/firestore";
import { NextResponse } from "next/server";
import { hashPassword, requireAdminApi } from "@/lib/auth";
import { COLLECTIONS } from "@/lib/collections";
import { firestoreDb, isFirebaseConfigured } from "@/lib/firebase";
import { userCreateSchema } from "@/lib/validators";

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
      collection(firestoreDb, COLLECTIONS.USERS),
      orderBy("createdAt", "desc")
    );
    const snapshot = await getDocs(q);
    const users = snapshot.docs.map((item) => {
      const data = item.data();
      return {
        id: item.id,
        _id: item.id,
        name: data.name,
        email: data.email,
        role: data.role || "admin",
        createdAt: data.createdAt,
      };
    });
    return NextResponse.json({ success: true, data: users });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to fetch admin users." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const authError = await requireAdminApi();
  if (authError) return authError;

  if (!isFirebaseConfigured()) {
    return NextResponse.json(
      { success: false, error: "Firebase is not configured." },
      { status: 503 }
    );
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

  const parsed = userCreateSchema.safeParse(body);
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

  const emailLower = parsed.data.email.toLowerCase();

  try {
    const existing = await getDocs(
      query(
        collection(firestoreDb, COLLECTIONS.USERS),
        where("email", "==", emailLower)
      )
    );
    if (!existing.empty) {
      return NextResponse.json(
        { success: false, error: "An admin account with this email already exists." },
        { status: 409 }
      );
    }

    const docRef = await addDoc(collection(firestoreDb, COLLECTIONS.USERS), {
      name: parsed.data.name,
      email: emailLower,
      role: parsed.data.role,
      passwordHash: hashPassword(parsed.data.password),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          id: docRef.id,
          _id: docRef.id,
          name: parsed.data.name,
          email: emailLower,
          role: parsed.data.role,
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to create admin user." },
      { status: 500 }
    );
  }
}
