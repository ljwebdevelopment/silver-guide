"use client";

import { Truck } from "lucide-react";
import { estimateDeliveryWindow } from "@/lib/utils";

export function ShippingEstimate() {
  return (
    <div className="flex items-start gap-3 border border-border-subtle p-4">
      <Truck className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.5} />
      <div className="text-xs leading-relaxed text-gray-mid">
        <p className="text-foreground">
          Estimated delivery: <strong>{estimateDeliveryWindow()}</strong>
        </p>
        <p className="mt-0.5">Free shipping on orders over $75. Fulfilled and tracked door to door.</p>
      </div>
    </div>
  );
}
