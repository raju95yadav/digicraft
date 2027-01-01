import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi } from "@/lib/auth";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/mongodb";
import { ContactMessageModel } from "@/models/ContactMessage";

const statusSchema = z.object({
  status: z.enum(["new", "reviewed", "replied"]),
});

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  const authError = await requireAdminApi();
  if (authError) return authError;

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { success: false, error: "MONGODB_URI is not configured." },
      { status: 503 }
    );
  }

  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json(
      { success: false, error: "Invalid message ID." },
      { status: 400 }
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

  const parsed = statusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: "Invalid status value." },
      { status: 400 }
    );
  }

  try {
    await connectToDatabase();
    const updated = await ContactMessageModel.findByIdAndUpdate(
      id,
      { status: parsed.data.status },
      { new: true }
    ).lean();

    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Message not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: updated });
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

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { success: false, error: "MONGODB_URI is not configured." },
      { status: 503 }
    );
  }

  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json(
      { success: false, error: "Invalid message ID." },
      { status: 400 }
    );
  }

  try {
    await connectToDatabase();
    const deleted = await ContactMessageModel.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json(
        { success: false, error: "Message not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, message: "Message deleted." });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to delete message." },
      { status: 500 }
    );
  }
}
