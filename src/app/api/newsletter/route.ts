import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/mongodb";
import { newsletterSchema } from "@/lib/validators";
import { NewsletterSubscriberModel } from "@/models/NewsletterSubscriber";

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
    const subscribers = await NewsletterSubscriberModel.find()
      .sort({ createdAt: -1 })
      .lean();
    return NextResponse.json({ success: true, data: subscribers });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to fetch subscribers." },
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

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      {
        success: false,
        error:
          "Database is not configured yet. Set MONGODB_URI in .env.local to store subscriptions.",
      },
      { status: 503 }
    );
  }

  try {
    await connectToDatabase();
    const subscriber = await NewsletterSubscriberModel.findOneAndUpdate(
      { email: parsed.data.email.toLowerCase() },
      { email: parsed.data.email.toLowerCase(), status: "subscribed" },
      { upsert: true, new: true }
    ).lean();

    return NextResponse.json(
      {
        success: true,
        message: "Subscribed! You'll receive engineering updates soon.",
        data: { id: subscriber._id },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to save subscription." },
      { status: 500 }
    );
  }
}
