import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import { getAdminSession } from "@/lib/auth";
import { isDatabaseConfigured } from "@/lib/mongodb";

export const metadata: Metadata = {
  title: "Admin Dashboard",
};

async function ProtectedDashboard() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  return (
    <AdminDashboardClient
      adminEmail={session.email}
      dbConfigured={isDatabaseConfigured()}
    />
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-sm text-muted-foreground">
          Loading admin console...
        </div>
      }
    >
      <ProtectedDashboard />
    </Suspense>
  );
}
