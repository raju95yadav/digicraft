import { NextResponse } from "next/server";
import {
  createSessionToken,
  getSessionCookieOptions,
  isAuthConfigured,
  verifyAdminAccount,
} from "@/lib/auth";
import { loginSchema } from "@/lib/validators";

export async function POST(request: Request) {
  if (!isAuthConfigured()) {
    return NextResponse.json(
      {
        success: false,
        error:
          "Admin authentication is not configured. Set AUTH_SECRET and ADMIN_EMAIL/ADMIN_PASSWORD in .env.local.",
      },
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

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: "Please provide a valid email and password." },
      { status: 400 }
    );
  }

  const { email, password } = parsed.data;
  const isValid = await verifyAdminAccount(email, password);
  if (!isValid) {
    return NextResponse.json(
      { success: false, error: "Invalid email or password." },
      { status: 401 }
    );
  }

  const token = createSessionToken(email);
  const response = NextResponse.json({
    success: true,
    user: { email, role: "admin" },
  });
  response.cookies.set({
    ...getSessionCookieOptions(),
    value: token,
  });

  return response;
}
