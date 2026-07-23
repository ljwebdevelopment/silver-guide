"use client";

import { useState } from "react";
import { Tag } from "lucide-react";
import { useCartStore } from "@/lib/store/cart-store";
import { cn } from "@/lib/utils";

export function DiscountCode() {
  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState<{ success: boolean; message: string } | null>(null);
  const applyDiscount = useCartStore((s) => s.applyDiscount);
  const discountCode = useCartStore((s) => s.discountCode);
  const clearDiscount = useCartStore((s) => s.clearDiscount);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    const result = applyDiscount(input);
    setFeedback(result);
  }

  if (discountCode) {
    return (
      <div className="flex items-center justify-between bg-surface-muted px-3 py-2.5 text-xs">
        <span className="flex items-center gap-2">
          <Tag className="h-3.5 w-3.5 text-gold" />
          <strong className="font-medium">{discountCode}</strong> applied
        </span>
        <button type="button" onClick={() => { clearDiscount(); setFeedback(null); setInput(""); }} className="text-gray-mid underline hover:text-foreground">
          Remove
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-1.5">
      <div className="flex items-center gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Discount code"
          aria-label="Discount code"
          className="h-10 flex-1 border border-border-subtle bg-transparent px-3 text-xs outline-none focus:border-gold"
        />
        <button type="submit" className="h-10 shrink-0 border border-charcoal px-4 text-xs font-medium uppercase tracking-wide hover:bg-charcoal hover:text-background">
          Apply
        </button>
      </div>
      {feedback && (
        <p className={cn("text-xs", feedback.success ? "text-emerald-600" : "text-red-500")}>{feedback.message}</p>
      )}
    </form>
  );
}
