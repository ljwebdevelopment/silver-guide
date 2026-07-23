"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return <p className="text-sm text-gold">You&rsquo;re on the list. Welcome to Silver Guide.</p>;
  }

  return (
    <form onSubmit={handleSubmit} className={cn("flex", compact ? "flex-col gap-2" : "flex-col gap-3 sm:flex-row")}>
      <input
        required
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email address"
        aria-label="Email address"
        className={cn(
          "h-11 flex-1 border border-border-subtle bg-transparent px-4 text-sm outline-none focus:border-gold",
          !compact && "sm:min-w-72",
        )}
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="h-11 shrink-0 bg-charcoal px-6 text-xs font-medium tracking-[0.1em] text-background uppercase transition-colors hover:bg-charcoal-soft disabled:opacity-60"
      >
        {status === "loading" ? "Joining…" : "Subscribe"}
      </button>
      {status === "error" && <p className="text-xs text-red-500">Something went wrong. Try again.</p>}
    </form>
  );
}
