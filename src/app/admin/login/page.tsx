import type { Metadata } from "next";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export const metadata: Metadata = {
  title: "Admin Sign In",
};

export default function AdminLoginPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center px-4 py-12">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 -z-10 opacity-45" />
      <AdminLoginForm />
    </main>
  );
}
