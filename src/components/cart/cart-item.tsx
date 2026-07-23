"use client";

import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { Product, ProductVariant } from "@/lib/types";
import { ProductMedia } from "@/components/ui/product-media";
import { useCartStore } from "@/lib/store/cart-store";
import { formatPrice } from "@/lib/utils";

export function CartItem({
  product,
  variant,
  quantity,
  unitPrice,
}: {
  product: Product;
  variant: ProductVariant;
  quantity: number;
  unitPrice: number;
}) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeLine = useCartStore((s) => s.removeLine);

  return (
    <div className="flex gap-4 py-5">
      <Link href={`/product/${product.slug}`} className="shrink-0">
        <ProductMedia category={product.category} imageKey={product.images[0]} className="h-24 w-24" iconClassName="h-8 w-8" />
      </Link>
      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div>
            <Link href={`/product/${product.slug}`} className="text-sm font-medium hover:text-gold">
              {product.name}
            </Link>
            <p className="mt-0.5 text-xs text-gray-mid">{variant.name}</p>
          </div>
          <button
            type="button"
            aria-label={`Remove ${product.name} from cart`}
            onClick={() => removeLine(product.id, variant.id)}
            className="text-gray-mid hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center border border-border-subtle">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => updateQuantity(product.id, variant.id, quantity - 1)}
              className="flex h-8 w-8 items-center justify-center hover:bg-surface-muted"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="w-8 text-center text-sm">{quantity}</span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => updateQuantity(product.id, variant.id, quantity + 1)}
              className="flex h-8 w-8 items-center justify-center hover:bg-surface-muted"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>
          <span className="text-sm font-medium">{formatPrice(unitPrice * quantity)}</span>
        </div>
      </div>
    </div>
  );
}
