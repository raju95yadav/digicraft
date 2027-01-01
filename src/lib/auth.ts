import crypto from "crypto";
import { collection, getDocs, limit, query, where } from "firebase/firestore";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { COLLECTIONS } from "@/lib/collections";
import { firestoreDb, isFirebaseConfigured } from "@/lib/firebase";

export const ADMIN_COOKIE_NAME = "digicraft_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

export interface AdminSessionPayload {
  email: string;
  role: "admin";
  exp: number;
}

function getAuthSecret(): string {
  const secret = process.env.AUTH_SECRET?.trim();
  if (!secret || secret.length < 16) {
    throw new Error("AUTH_SECRET must be configured with at least 16 characters.");
  }
  return secret;
}

export function isAuthConfigured(): boolean {
  const hasSecret = (process.env.AUTH_SECRET?.trim().length ?? 0) >= 16;
  const hasEnvAdmin = Boolean(
    process.env.ADMIN_EMAIL?.trim() && process.env.ADMIN_PASSWORD?.trim()
  );
  return hasSecret && (hasEnvAdmin || isFirebaseConfigured());
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPasswordHash(
  password: string,
  storedHash: string
): boolean {
  const [salt, key] = storedHash.split(":");
  if (!salt || !key) return false;
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return safeEqual(derived, key);
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  const configuredEmail = process.env.ADMIN_EMAIL?.trim();
  const configuredPassword = process.env.ADMIN_PASSWORD?.trim();

  if (!configuredEmail || !configuredPassword) {
    return false;
  }

  return (
    safeEqual(email.trim().toLowerCase(), configuredEmail.toLowerCase()) &&
    safeEqual(password, configuredPassword)
  );
}

export async function verifyAdminAccount(
  email: string,
  password: string
): Promise<boolean> {
  if (verifyAdminCredentials(email, password)) {
    return true;
  }

  if (!isFirebaseConfigured()) {
    return false;
  }

  try {
    const q = query(
      collection(firestoreDb, COLLECTIONS.USERS),
      where("email", "==", email.trim().toLowerCase()),
      limit(1)
    );
    const snapshot = await getDocs(q);
    if (snapshot.empty) return false;

    const user = snapshot.docs[0].data();
    if (typeof user.passwordHash !== "string") return false;
    return verifyPasswordHash(password, user.passwordHash);
  } catch {
    return false;
  }
}

function signPayload(encodedPayload: string, secret: string): string {
  return crypto
    .createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("base64url");
}

export function createSessionToken(email: string): string {
  const secret = getAuthSecret();
  const payload: AdminSessionPayload = {
    email,
    role: "admin",
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const signature = signPayload(encoded, secret);
  return `${encoded}.${signature}`;
}

export function verifySessionToken(token: string): AdminSessionPayload | null {
  try {
    const secret = getAuthSecret();
    const parts = token.split(".");
    if (parts.length !== 2) return null;

    const [encoded, signature] = parts;
    const expected = signPayload(encoded, secret);
    if (!safeEqual(signature, expected)) return null;

    const decoded = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as AdminSessionPayload;

    if (!decoded.exp || decoded.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }

    return decoded;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export async function requireAdminApi(): Promise<NextResponse | null> {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { success: false, error: "Unauthorized. Admin authentication required." },
      { status: 401 }
    );
  }
  return null;
}

export function getSessionCookieOptions(maxAge = SESSION_TTL_SECONDS) {
  return {
    name: ADMIN_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  };
}
