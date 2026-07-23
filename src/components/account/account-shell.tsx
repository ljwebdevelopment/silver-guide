"use client";

import { useAuthStore } from "@/lib/store/auth-store";
import { useMounted } from "@/lib/use-mounted";
import { AccountNav } from "@/components/account/account-nav";

export function AccountShell({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const mounted = useMounted();

  if (!mounted) return <div className="min-h-[40vh]" />;

  if (!isAuthenticated) {
    return <div>{children}</div>;
  }

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
      <aside className="lg:sticky lg:top-24 lg:h-fit">
        <AccountNav />
      </aside>
      <div>{children}</div>
    </div>
  );
}
