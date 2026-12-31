/**
 * Admin authentication helper placeholder.
 * Integrate NextAuth / JWT / session verification here when building /admin.
 */
export interface AuthSession {
  userId: string;
  email: string;
  role: "admin" | "editor";
}

export function getAuthSecret(): string | undefined {
  return process.env.AUTH_SECRET;
}

export async function getServerSession(): Promise<AuthSession | null> {
  // Placeholder until admin authentication is implemented.
  return null;
}
