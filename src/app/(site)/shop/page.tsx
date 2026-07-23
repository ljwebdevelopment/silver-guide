import type { Metadata } from "next";
import { products } from "@/lib/data/products";
import { PageHeader } from "@/components/ui/page-header";
import { Container } from "@/components/ui/container";
import { ShopPageClient } from "@/components/shop/shop-page-client";

export const metadata: Metadata = {
  title: "Shop All",
  description: "Browse the full Silver Guide collection — watches, wallets, sunglasses, bracelets, rings, chains, belts and gift sets.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <>
      <PageHeader
        eyebrow="Shop"
        title="All Products"
        description="Every piece in the collection, in one place. Filter by category, material, or price to find your next everyday carry."
      />
      <Container className="py-14">
        <ShopPageClient products={products} showCategoryFilter />
      </Container>
    </>
  );
}
