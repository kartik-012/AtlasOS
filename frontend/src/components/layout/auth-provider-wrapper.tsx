"use client";

import { AuthProvider } from "@/lib/auth-context";

/** Client wrapper that provides AuthProvider context to server component layouts. */
export function AuthProviderWrapper({ children }: { children: React.ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>;
}
