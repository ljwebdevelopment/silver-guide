"use client";

import { useState } from "react";
import Link from "next/link";
import { Package, Heart, MapPin, Truck } from "lucide-react";
import { useAuthStore } from "@/lib/store/auth-store";
import { mockOrders } from "@/lib/data/orders";
import { useMounted } from "@/lib/use-mounted";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function AuthForms() {
  const [tab, setTab] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const login = useAuthStore((s) => s.login);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    login(email, tab === "register" ? name : undefined);
  }

  return (
    <div className="mx-auto max-w-sm">
      <div className="mb-8 flex border-b border-border-subtle">
        {(["login", "register"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={cn(
              "flex-1 border-b-2 py-3 text-xs font-medium tracking-[0.1em] uppercase transition-colors",
              tab === t ? "border-gold text-foreground" : "border-transparent text-gray-mid",
            )}
          >
            {t === "login" ? "Sign In" : "Create Account"}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {tab === "register" && (
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            aria-label="Full name"
            className="h-11 border border-border-subtle bg-transparent px-3 text-sm outline-none focus:border-gold"
          />
        )}
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
          aria-label="Email address"
          className="h-11 border border-border-subtle bg-transparent px-3 text-sm outline-none focus:border-gold"
        />
        <input
          required
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          aria-label="Password"
          minLength={6}
          className="h-11 border border-border-subtle bg-transparent px-3 text-sm outline-none focus:border-gold"
        />
        <Button type="submit" size="lg">{tab === "login" ? "Sign In" : "Create Account"}</Button>
        {tab === "login" && (
          <button type="button" className="text-xs text-gray-mid underline underline-offset-4 hover:text-foreground">
            Forgot your password?
          </button>
        )}
      </form>
    </div>
  );
}

function Dashboard() {
  const name = useAuthStore((s) => s.name);
  const recentOrder = mockOrders[mockOrders.length - 1];

  const cards = [
    { href: "/account/orders", icon: Package, label: "Order History", desc: `${mockOrders.length} orders` },
    { href: "/account/wishlist", icon: Heart, label: "Wishlist", desc: "Saved items" },
    { href: "/account/addresses", icon: MapPin, label: "Saved Addresses", desc: "Manage addresses" },
    { href: "/account/tracking", icon: Truck, label: "Track Order", desc: recentOrder ? `Latest: ${recentOrder.id}` : "No orders yet" },
  ];

  return (
    <div>
      <h2 className="font-display text-2xl">Welcome back{name ? `, ${name}` : ""}</h2>
      <p className="mt-1 text-sm text-gray-mid">Manage your orders, wishlist, and account details.</p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {cards.map((c) => (
          <Link key={c.href} href={c.href} className="flex items-center gap-4 border border-border-subtle p-5 transition-colors hover:border-gold">
            <c.icon className="h-5 w-5 text-gold" strokeWidth={1.5} />
            <div>
              <p className="text-sm font-medium">{c.label}</p>
              <p className="text-xs text-gray-mid">{c.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function AccountPage() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const mounted = useMounted();

  if (!mounted) return null;

  return isAuthenticated ? <Dashboard /> : <AuthForms />;
}
