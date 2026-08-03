"use client";

import * as React from "react";
import type { SupabaseClient } from "@supabase/supabase-js";

import { hasPublicSupabaseEnv } from "@/lib/env";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type { Database } from "@/types/database";

type SupabaseProviderProps = {
  children: React.ReactNode;
};

const SupabaseContext = React.createContext<SupabaseClient<Database> | null>(null);

export function SupabaseProvider({ children }: SupabaseProviderProps) {
  const [client] = React.useState(() => {
    if (!hasPublicSupabaseEnv) {
      return null;
    }

    return createSupabaseBrowserClient();
  });

  return <SupabaseContext.Provider value={client}>{children}</SupabaseContext.Provider>;
}

export function useSupabaseContext() {
  return React.useContext(SupabaseContext);
}
