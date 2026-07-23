"use client";

import { useWishlistStore } from "@/lib/store/wishlist-store";
import { products } from "@/lib/data/products";
import { ProductCard } from "@/components/product/product-card";
import { AccountGate } from "@/components/account/account-gate";
import { LinkButton } from "@/components/ui/button";

export default function WishlistPage() {
  const productIds = useWishlistStore((s) => s.productIds);
  const items = products.filter((p) => productIds.includes(p.id));

  return (
    <AccountGate>
      <h2 className="mb-6 font-display text-2xl">Wishlist</h2>
      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-16 text-center">
          <p className="text-sm text-gray-mid">Your wishlist is empty.</p>
          <LinkButton href="/shop">Browse Products</LinkButton>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </AccountGate>
  );
}
