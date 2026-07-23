"use client";

import { useState } from "react";
import { CheckCircle2, Circle, Package, Truck, Home } from "lucide-react";
import { mockOrders } from "@/lib/data/orders";
import { AccountGate } from "@/components/account/account-gate";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const steps = [
  { key: "processing", label: "Order Processed", icon: Package },
  { key: "shipped", label: "Shipped", icon: Truck },
  { key: "delivered", label: "Delivered", icon: Home },
] as const;

function TrackingTimeline({ status }: { status: string }) {
  const currentIndex = steps.findIndex((s) => s.key === status);

  return (
    <div className="flex flex-col gap-0">
      {steps.map((step, i) => {
        const done = currentIndex >= i;
        return (
          <div key={step.key} className="flex gap-4">
            <div className="flex flex-col items-center">
              {done ? (
                <CheckCircle2 className="h-5 w-5 text-gold" />
              ) : (
                <Circle className="h-5 w-5 text-gray-mid" />
              )}
              {i < steps.length - 1 && (
                <div className={cn("my-1 h-10 w-px", done ? "bg-gold" : "bg-border-subtle")} />
              )}
            </div>
            <div className="pb-8">
              <p className={cn("text-sm font-medium", !done && "text-gray-mid")}>{step.label}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function TrackingPage() {
  const [orderId, setOrderId] = useState("");
  const [result, setResult] = useState<typeof mockOrders[number] | null | undefined>(undefined);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setResult(mockOrders.find((o) => o.id.toLowerCase() === orderId.trim().toLowerCase()) ?? null);
  }

  return (
    <AccountGate>
      <h2 className="mb-6 font-display text-2xl">Track Order</h2>
      <form onSubmit={handleSubmit} className="mb-8 flex max-w-md gap-2">
        <input
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          placeholder="Order number (e.g. SG-10482)"
          aria-label="Order number"
          className="h-11 flex-1 border border-border-subtle bg-transparent px-3 text-sm outline-none focus:border-gold"
        />
        <Button type="submit">Track</Button>
      </form>

      {result === null && <p className="text-sm text-gray-mid">No order found with that number.</p>}

      {result && (
        <div className="max-w-md border border-border-subtle p-6">
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm font-medium">{result.id}</p>
            {result.trackingNumber && <p className="text-xs text-gray-mid">Tracking: {result.trackingNumber}</p>}
          </div>
          <TrackingTimeline status={result.status} />
        </div>
      )}

      {result === undefined && (
        <div className="flex flex-col gap-3">
          <p className="text-xs text-gray-mid">Your recent orders:</p>
          {mockOrders.map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => {
                setOrderId(o.id);
                setResult(o);
              }}
              className="flex max-w-md items-center justify-between border border-border-subtle p-3 text-left text-sm hover:border-gold"
            >
              <span>{o.id}</span>
              <span className="text-xs capitalize text-gray-mid">{o.status}</span>
            </button>
          ))}
        </div>
      )}
    </AccountGate>
  );
}
