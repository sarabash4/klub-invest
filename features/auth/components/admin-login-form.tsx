"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, LockKeyhole } from "lucide-react";
import { useMemo } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { loginSchema, type LoginSchema } from "@/features/auth/schemas/login-schema";
import { useAdminLogin } from "@/features/auth/hooks/use-admin-login";

type AdminLoginFormProps = {
  initialError?: string | undefined;
};

function formatInitialError(errorCode?: string) {
  if (!errorCode) {
    return null;
  }

  if (errorCode === "unauthorized") {
    return "Your account does not have access to the admin dashboard.";
  }

  if (errorCode === "env") {
    return "Supabase environment variables are missing. Configure .env.local first.";
  }

  return "Authentication is required to continue.";
}

export function AdminLoginForm({ initialError }: AdminLoginFormProps) {
  const { mutateAsync, isPending, error } = useAdminLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const alertMessage = useMemo(() => {
    if (error instanceof Error) {
      return error.message;
    }

    return formatInitialError(initialError);
  }, [error, initialError]);

  const onSubmit = handleSubmit(async (payload) => {
    try {
      await mutateAsync(payload);
    } catch {
      // Error is handled by react-query and displayed in form alert.
    }
  });

  return (
    <form
      onSubmit={onSubmit}
      className="w-full space-y-5 rounded-2xl border bg-card p-6 text-card-foreground shadow-sm"
      noValidate
      aria-label="Admin login form"
    >
      <div className="space-y-1">
        <h1 className="flex items-center gap-2 text-2xl font-medium tracking-tight">
          <LockKeyhole className="size-5 text-primary" />
          Admin Login
        </h1>
        <p className="text-sm text-muted-foreground">
          Sign in with an employee account to access the dashboard.
        </p>
      </div>

      {alertMessage ? (
        <p className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {alertMessage}
        </p>
      ) : null}

      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          className="h-10 w-full rounded-md border bg-background px-3 text-sm outline-none ring-offset-background transition focus-visible:ring-2 focus-visible:ring-ring"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email")}
        />
        {errors.email ? (
          <p id="email-error" className="text-sm text-destructive">
            {errors.email.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <label htmlFor="password" className="text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          className="h-10 w-full rounded-md border bg-background px-3 text-sm outline-none ring-offset-background transition focus-visible:ring-2 focus-visible:ring-ring"
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? "password-error" : undefined}
          {...register("password")}
        />
        {errors.password ? (
          <p id="password-error" className="text-sm text-destructive">
            {errors.password.message}
          </p>
        ) : null}
      </div>

      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? <LoaderCircle className="size-4 animate-spin" /> : null}
        Continue
      </Button>
    </form>
  );
}
