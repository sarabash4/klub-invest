import { redirect } from "next/navigation";

import { AdminLoginForm } from "@/features/auth/components/admin-login-form";
import { getAdminAuthState } from "@/features/auth/services/auth-session-service";

type AdminLoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function AdminLoginPage({ searchParams }: AdminLoginPageProps) {
  const authState = await getAdminAuthState();

  if (authState.userId && authState.isEmployee) {
    redirect("/admin");
  }

  const params = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-md">
        <AdminLoginForm initialError={params.error} />
      </div>
    </main>
  );
}
