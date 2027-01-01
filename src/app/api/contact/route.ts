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
import { COLLECTIONS } from "@/lib/collections";
import { escapeHtml, isResendConfigured, sendResendEmail } from "@/lib/email";
import { firestoreDb, isFirebaseConfigured } from "@/lib/firebase";
import { contactSchema } from "@/lib/validators";

const COLLECTION = COLLECTIONS.CONTACT_MESSAGES;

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

    const notifyEmail =
      process.env.CONTACT_NOTIFICATION_EMAIL?.trim() ||
      process.env.ADMIN_EMAIL?.trim();

    if (isResendConfigured() && notifyEmail) {
      await sendResendEmail({
        to: notifyEmail,
        replyTo: parsed.data.email,
        subject: `[DigiCraft Inquiry] ${parsed.data.subject}`,
        html: `
          <h2>New Contact Inquiry</h2>
          <p><strong>Name:</strong> ${escapeHtml(parsed.data.name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(parsed.data.email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(parsed.data.phone)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(parsed.data.subject)}</p>
          <p><strong>Message:</strong></p>
          <p>${escapeHtml(parsed.data.message)}</p>
        `,
      }).catch(() => false);
    }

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
