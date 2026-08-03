import { redirect } from "next/navigation";

import { AdminNav } from "@/components/layout/admin-nav";
import { getAdminAuthState } from "@/features/auth/services/auth-session-service";

type AdminLayoutProps = {
  children: React.ReactNode;
};

export default async function AdminLayout({ children }: AdminLayoutProps) {
  const authState = await getAdminAuthState();

  if (!authState.userId || !authState.isEmployee) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="border-b bg-background">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4">
          <p className="text-sm text-muted-foreground">
            Signed in as {authState.fullName ?? authState.email} ({authState.role ?? "employee"})
          </p>
          <form action="/admin/logout" method="post">
            <button
              type="submit"
              className="rounded-md border px-3 py-1.5 text-sm transition hover:bg-muted"
            >
              Sign out
            </button>
          </form>
        </div>
        <AdminNav />
      </header>
      <main className="mx-auto w-full max-w-7xl p-6">{children}</main>
    </div>
  );
}
