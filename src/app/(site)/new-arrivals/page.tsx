import type { Metadata } from "next";
import { getNewArrivals } from "@/lib/data/products";
import { PageHeader } from "@/components/ui/page-header";
import { Container } from "@/components/ui/container";
import { ShopPageClient } from "@/components/shop/shop-page-client";

export const metadata: Metadata = {
  title: "New Arrivals",
  description: "The latest additions to the Silver Guide collection.",
  alternates: { canonical: "/new-arrivals" },
};

export default function NewArrivalsPage() {
  return (
    <>
      <PageHeader eyebrow="Just Landed" title="New Arrivals" description="Fresh off the line — the newest pieces in the collection." />
      <Container className="py-14">
        <ShopPageClient products={getNewArrivals()} showCategoryFilter />
      </Container>
    </>
  );
}
