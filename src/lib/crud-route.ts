import mongoose, { type Model } from "mongoose";
import { NextResponse } from "next/server";
import type { ZodObject, ZodRawShape } from "zod";
import { requireAdminApi } from "@/lib/auth";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/mongodb";

function dbNotConfiguredResponse() {
  return NextResponse.json(
    {
      success: false,
      error: "MONGODB_URI is not configured in environment variables.",
    },
    { status: 503 }
  );
}

export function createCollectionHandlers<T>(
  model: Model<T>,
  schema: ZodObject<ZodRawShape>,
  sort: Record<string, 1 | -1> = { createdAt: -1 }
) {
  async function GET() {
    if (!isDatabaseConfigured()) {
      return dbNotConfiguredResponse();
    }

    try {
      await connectToDatabase();
      const items = await model.find().sort(sort).lean();
      return NextResponse.json({ success: true, data: items });
    } catch {
      return NextResponse.json(
        { success: false, error: "Failed to fetch records from database." },
        { status: 500 }
      );
    }
  }

  async function POST(request: Request) {
    const authError = await requireAdminApi();
    if (authError) return authError;

    if (!isDatabaseConfigured()) {
      return dbNotConfiguredResponse();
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
      await connectToDatabase();
      const created = await model.create(
        parsed.data as Parameters<typeof model.create>[0]
      );
      return NextResponse.json(
        { success: true, data: created },
        { status: 201 }
      );
    } catch (error) {
      const code = (error as { code?: number }).code;
      if (code === 11000) {
        return NextResponse.json(
          { success: false, error: "A record with this unique identifier already exists." },
          { status: 409 }
        );
      }
      return NextResponse.json(
        { success: false, error: "Failed to create record." },
        { status: 500 }
      );
    }
  }

  return { GET, POST };
}

export function createItemHandlers<T>(
  model: Model<T>,
  schema: ZodObject<ZodRawShape>
) {
  type RouteContext = { params: Promise<{ id: string }> };

  async function GET(_request: Request, context: RouteContext) {
    if (!isDatabaseConfigured()) {
      return dbNotConfiguredResponse();
    }

    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: "Invalid record ID." },
        { status: 400 }
      );
    }

    try {
      await connectToDatabase();
      const item = await model.findById(id).lean();
      if (!item) {
        return NextResponse.json(
          { success: false, error: "Record not found." },
          { status: 404 }
        );
      }
      return NextResponse.json({ success: true, data: item });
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

    if (!isDatabaseConfigured()) {
      return dbNotConfiguredResponse();
    }

    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: "Invalid record ID." },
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
      await connectToDatabase();
      const updated = await model
        .findByIdAndUpdate(
          id,
          parsed.data as Record<string, unknown>,
          { new: true, runValidators: true }
        )
        .lean();
      if (!updated) {
        return NextResponse.json(
          { success: false, error: "Record not found." },
          { status: 404 }
        );
      }
      return NextResponse.json({ success: true, data: updated });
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

    if (!isDatabaseConfigured()) {
      return dbNotConfiguredResponse();
    }

    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: "Invalid record ID." },
        { status: 400 }
      );
    }

    try {
      await connectToDatabase();
      const deleted = await model.findByIdAndDelete(id).lean();
      if (!deleted) {
        return NextResponse.json(
          { success: false, error: "Record not found." },
          { status: 404 }
        );
      }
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
