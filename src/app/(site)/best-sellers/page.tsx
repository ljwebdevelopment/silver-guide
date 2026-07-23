import type { Metadata } from "next";
import { getBestSellers } from "@/lib/data/products";
import { PageHeader } from "@/components/ui/page-header";
import { Container } from "@/components/ui/container";
import { ShopPageClient } from "@/components/shop/shop-page-client";

export const metadata: Metadata = {
  title: "Best Sellers",
  description: "The most-worn pieces in the Silver Guide collection, chosen by customers.",
  alternates: { canonical: "/best-sellers" },
};

export default function BestSellersPage() {
  return (
    <>
      <PageHeader eyebrow="Fan Favorites" title="Best Sellers" description="The pieces our customers reach for again and again." />
      <Container className="py-14">
        <ShopPageClient products={getBestSellers()} showCategoryFilter />
      </Container>
    </>
  );
}
