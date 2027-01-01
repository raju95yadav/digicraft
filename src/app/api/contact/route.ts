import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/mongodb";
import { contactSchema } from "@/lib/validators";
import { ContactMessageModel } from "@/models/ContactMessage";

export async function GET() {
  const authError = await requireAdminApi();
  if (authError) return authError;

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { success: false, error: "MONGODB_URI is not configured." },
      { status: 503 }
    );
  }

  try {
    await connectToDatabase();
    const messages = await ContactMessageModel.find()
      .sort({ createdAt: -1 })
      .lean();
    return NextResponse.json({ success: true, data: messages });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to fetch contact messages." },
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

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      {
        success: false,
        error:
          "Database is not configured yet. Set MONGODB_URI in .env.local to store contact inquiries.",
      },
      { status: 503 }
    );
  }

  try {
    await connectToDatabase();
    const created = await ContactMessageModel.create(parsed.data);
    return NextResponse.json(
      {
        success: true,
        message: "Thank you! Your inquiry has been received.",
        data: { id: created._id },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to save your inquiry." },
      { status: 500 }
    );
  }
}
