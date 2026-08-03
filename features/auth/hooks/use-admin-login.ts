"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import type { LoginSchema } from "@/features/auth/schemas/login-schema";
import { signInWithEmailAndPassword } from "@/features/auth/services/auth-client-service";
import { useSupabaseClient } from "@/hooks/use-supabase-client";
import { requireSupabaseClient } from "@/lib/supabase/require-client";

export function useAdminLogin() {
  const supabase = useSupabaseClient();
  const router = useRouter();

  return useMutation({
    mutationFn: async (payload: LoginSchema) => {
      let errorMessage: string | null = null;

      try {
        const { error } = await signInWithEmailAndPassword(
          requireSupabaseClient(supabase),
          payload,
        );

        if (error) {
          errorMessage = error.message;
        }
      } catch {
        errorMessage =
          "Network request to Supabase failed. Verify URL/key, then check browser extensions or firewall.";
      }

      if (errorMessage) {
        throw new Error(errorMessage);
      }
    },
    onSuccess: () => {
      router.replace("/admin");
      router.refresh();
    },
  });
}
