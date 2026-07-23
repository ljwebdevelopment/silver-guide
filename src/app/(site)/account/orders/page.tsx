"use client";

import Link from "next/link";
import { mockOrders } from "@/lib/data/orders";
import { ProductMedia } from "@/components/ui/product-media";
import { AccountGate } from "@/components/account/account-gate";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";

const statusVariant: Record<string, "default" | "gold" | "outline"> = {
  processing: "outline",
  shipped: "gold",
  delivered: "default",
  returned: "outline",
};

export default function OrdersPage() {
  return (
    <AccountGate>
      <h2 className="mb-6 font-display text-2xl">Order History</h2>
      <div className="flex flex-col gap-4">
        {mockOrders.map((order) => (
          <div key={order.id} className="border border-border-subtle p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-medium">{order.id}</p>
                <p className="text-xs text-gray-mid">
                  Placed {new Date(order.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                </p>
              </div>
              <Badge variant={statusVariant[order.status]}>{order.status}</Badge>
            </div>
            <div className="flex flex-col gap-3">
              {order.items.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <ProductMedia
                    category={item.category}
                    imageKey={item.image}
                    className="h-12 w-12 shrink-0"
                    iconClassName="h-4 w-4"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium">{item.name}</p>
                    <p className="text-xs text-gray-mid">Qty {item.quantity}</p>
                  </div>
                  <span className="text-xs">{formatPrice(item.priceCents)}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-3">
              <span className="text-sm font-medium">Total: {formatPrice(order.total)}</span>
              <Link href="/account/tracking" className="text-xs text-gold underline underline-offset-4">
                Track Order
              </Link>
            </div>
          </div>
        ))}
      </div>
    </AccountGate>
  );
}
