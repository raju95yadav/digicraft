import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { isCloudinaryConfigured, uploadImageToCloudinary } from "@/lib/cloudinary";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/svg+xml",
]);

export async function POST(request: Request) {
  const authError = await requireAdminApi();
  if (authError) return authError;

  if (!isCloudinaryConfigured()) {
    return NextResponse.json(
      {
        success: false,
        error: "Cloudinary credentials are not configured in .env.local.",
      },
      { status: 503 }
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid multipart form data." },
      { status: 400 }
    );
  }

  const file = formData.get("file");
  const folder = String(formData.get("folder") || "digicraft");

  if (!(file instanceof File)) {
    return NextResponse.json(
      { success: false, error: "No image file provided." },
      { status: 400 }
    );
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json(
      { success: false, error: "Unsupported image format." },
      { status: 400 }
    );
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return NextResponse.json(
      { success: false, error: "Image exceeds 5MB maximum size." },
      { status: 400 }
    );
  }

  try {
    const result = await uploadImageToCloudinary(file, folder);
    return NextResponse.json({ success: true, data: result }, { status: 201 });
  } catch {
    return NextResponse.json(
      { success: false, error: "Image upload failed." },
      { status: 500 }
    );
  }
}
