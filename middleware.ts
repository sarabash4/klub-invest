import { NextResponse, type NextRequest } from "next/server";

import { createSupabaseMiddlewareClient } from "@/lib/supabase/middleware";

const ADMIN_PREFIX = "/admin";
const ADMIN_LOGIN_PATH = "/admin/login";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAdminRoute = pathname.startsWith(ADMIN_PREFIX);

  if (!isAdminRoute) {
    return NextResponse.next();
  }

  let supabaseClient: Awaited<
    ReturnType<typeof createSupabaseMiddlewareClient>
  >["supabase"] | null = null;
  let response: NextResponse | null = null;

  try {
    const middlewareClient = await createSupabaseMiddlewareClient(request);
    supabaseClient = middlewareClient.supabase;
    response = middlewareClient.response;
  } catch {
    if (pathname === ADMIN_LOGIN_PATH) {
      return NextResponse.next();
    }

    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = ADMIN_LOGIN_PATH;
    loginUrl.searchParams.set("error", "env");
    return NextResponse.redirect(loginUrl);
  }

  if (!supabaseClient || !response) {
    if (pathname === ADMIN_LOGIN_PATH) {
      return NextResponse.next();
    }

    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = ADMIN_LOGIN_PATH;
    loginUrl.searchParams.set("error", "env");
    return NextResponse.redirect(loginUrl);
  }

  const {
    data: { user },
  } = await supabaseClient.auth.getUser();

  const isLoginRoute = pathname === ADMIN_LOGIN_PATH;

  if (!user) {
    if (isLoginRoute) {
      return response;
    }

    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = ADMIN_LOGIN_PATH;
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  const { data: isEmployee, error: employeeCheckError } = await supabaseClient.rpc("is_employee");
  const hasEmployeeAccess = !employeeCheckError && Boolean(isEmployee);

  if (!hasEmployeeAccess) {
    await supabaseClient.auth.signOut();

    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = ADMIN_LOGIN_PATH;
    loginUrl.searchParams.set("error", "unauthorized");
    return NextResponse.redirect(loginUrl);
  }

  if (isLoginRoute) {
    const adminUrl = request.nextUrl.clone();
    adminUrl.pathname = "/admin";
    return NextResponse.redirect(adminUrl);
  }

  return response;
}

export const config = {
  matcher: ["/admin/:path*"],
};
