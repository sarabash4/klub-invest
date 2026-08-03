export type AppRole = "admin" | "manager" | "sales_agent";

export type AdminAuthState = {
  userId: string | null;
  email: string | null;
  fullName: string | null;
  isEmployee: boolean;
  role: AppRole | null;
};
