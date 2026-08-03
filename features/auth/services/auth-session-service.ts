import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { AdminAuthState, AppRole } from "@/features/auth/types/auth.types";

const ALLOWED_ROLES = new Set<AppRole>(["admin", "manager", "sales_agent"]);

export async function getAdminAuthState(): Promise<AdminAuthState> {
  let supabase;

  try {
    supabase = await createSupabaseServerClient();
  } catch {
    return {
      userId: null,
      email: null,
      fullName: null,
      isEmployee: false,
      role: null,
    };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      userId: null,
      email: null,
      fullName: null,
      isEmployee: false,
      role: null,
    };
  }

  const [{ data: isEmployee }, { data: roleRaw }, { data: profile }] = await Promise.all([
    supabase.rpc("is_employee"),
    supabase.rpc("get_my_role"),
    supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle(),
  ]);

  const role =
    typeof roleRaw === "string" && ALLOWED_ROLES.has(roleRaw as AppRole)
      ? (roleRaw as AppRole)
      : null;

  return {
    userId: user.id,
    email: user.email ?? null,
    fullName: profile?.full_name ?? null,
    isEmployee: Boolean(isEmployee),
    role,
  };
}
