"use client";

import { useAuthStore } from "@/lib/store/auth-store";
import { useMounted } from "@/lib/use-mounted";
import { LinkButton } from "@/components/ui/button";

export function AccountGate({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const mounted = useMounted();

  if (!mounted) return null;

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <p className="text-sm text-gray-mid">Sign in to view this page.</p>
        <LinkButton href="/account">Sign In</LinkButton>
      </div>
    );
  }

  return <>{children}</>;
}
