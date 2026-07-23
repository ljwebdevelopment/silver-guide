"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Package, Heart, MapPin, Undo2, Truck, User, LogOut } from "lucide-react";
import { useAuthStore } from "@/lib/store/auth-store";
import { cn } from "@/lib/utils";

const links = [
  { href: "/account", label: "Overview", icon: User },
  { href: "/account/orders", label: "Order History", icon: Package },
  { href: "/account/wishlist", label: "Wishlist", icon: Heart },
  { href: "/account/addresses", label: "Saved Addresses", icon: MapPin },
  { href: "/account/returns", label: "Returns", icon: Undo2 },
  { href: "/account/tracking", label: "Track Order", icon: Truck },
];

export function AccountNav() {
  const pathname = usePathname();
  const logout = useAuthStore((s) => s.logout);

  return (
    <nav aria-label="Account" className="flex flex-col gap-1">
      {links.map((link) => {
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 text-sm transition-colors",
              active ? "bg-charcoal text-background" : "text-gray-mid hover:bg-surface-muted hover:text-foreground",
            )}
          >
            <link.icon className="h-4 w-4" strokeWidth={1.5} />
            {link.label}
          </Link>
        );
      })}
      <button
        type="button"
        onClick={logout}
        className="mt-2 flex items-center gap-3 px-3 py-2.5 text-left text-sm text-gray-mid hover:bg-surface-muted hover:text-foreground"
      >
        <LogOut className="h-4 w-4" strokeWidth={1.5} /> Sign Out
      </button>
    </nav>
  );
}
