import {
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { COLLECTIONS } from "@/lib/collections";
import { escapeHtml, isResendConfigured, sendResendEmail } from "@/lib/email";
import { firestoreDb, isFirebaseConfigured } from "@/lib/firebase";
import { newsletterSchema } from "@/lib/validators";

const COLLECTION = COLLECTIONS.NEWSLETTER;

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
      orderBy("updatedAt", "desc")
    );
    const snapshot = await getDocs(q);
    const subscribers = snapshot.docs.map((item) => ({
      id: item.id,
      _id: item.id,
      ...item.data(),
    }));
    return NextResponse.json({ success: true, data: subscribers });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to fetch subscribers from Firestore." },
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

  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: parsed.error.issues[0]?.message || "Invalid email address.",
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

  const emailLower = parsed.data.email.toLowerCase();

  try {
    const ref = doc(firestoreDb, COLLECTION, emailLower);
    await setDoc(
      ref,
      {
        email: emailLower,
        status: "subscribed",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );

    if (isResendConfigured()) {
      await sendResendEmail({
        to: emailLower,
        subject: "Welcome to DigiCraft Engineering Updates",
        html: `
          <h2>Welcome to DigiCraft</h2>
          <p>Thanks for subscribing (${escapeHtml(emailLower)}). You will receive our monthly engineering notes and product releases.</p>
        `,
      }).catch(() => false);
    }

    return NextResponse.json(
      {
        success: true,
        message: "Subscribed! You'll receive engineering updates soon.",
        data: { id: emailLower },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to save subscription to Firestore." },
      { status: 500 }
    );
  }
}
