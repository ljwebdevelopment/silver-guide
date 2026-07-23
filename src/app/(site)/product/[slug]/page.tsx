import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { products, getProductBySlug, getRelatedProducts } from "@/lib/data/products";
import { getCategory } from "@/lib/data/categories";
import { Container } from "@/components/ui/container";
import { ImageGallery } from "@/components/product/image-gallery";
import { PurchasePanel } from "@/components/product/purchase-panel";
import { TrustBadges } from "@/components/product/trust-badges";
import { Reviews } from "@/components/product/reviews";
import { RelatedProducts } from "@/components/product/related-products";
import { RecentlyViewed } from "@/components/product/recently-viewed";
import { RecentlyViewedTracker } from "@/components/product/recently-viewed-tracker";
import { Accordion, AccordionItem } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site-config";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  const title = product.name;
  const description = product.tagline;

  return {
    title,
    description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: `${title} — ${siteConfig.name}`,
      description,
      type: "website",
      url: `${siteConfig.url}/product/${product.slug}`,
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = getRelatedProducts(product);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.variants[0]?.sku,
    category: category?.name,
    aggregateRating: product.reviews.length
      ? {
          "@type": "AggregateRating",
          ratingValue: product.rating,
          reviewCount: product.reviewCount,
        }
      : undefined,
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: (product.priceCents / 100).toFixed(2),
      availability: product.variants.some((v) => v.inStock)
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `${siteConfig.url}/product/${product.slug}`,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Shop", item: `${siteConfig.url}/shop` },
      ...(category
        ? [{ "@type": "ListItem", position: 2, name: category.name, item: `${siteConfig.url}/shop/${category.slug}` }]
        : []),
      {
        "@type": "ListItem",
        position: category ? 3 : 2,
        name: product.name,
        item: `${siteConfig.url}/product/${product.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <RecentlyViewedTracker slug={product.slug} />

      <Container className="py-8">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-gray-mid">
          <Link href="/shop" className="hover:text-foreground">Shop</Link>
          <ChevronRight className="h-3 w-3" />
          {category && (
            <>
              <Link href={`/shop/${category.slug}`} className="hover:text-foreground">{category.name}</Link>
              <ChevronRight className="h-3 w-3" />
            </>
          )}
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <ImageGallery product={product} />
          <PurchasePanel product={product} />
        </div>

        <div className="mt-12">
          <TrustBadges />
        </div>

        <div className="mt-20 grid grid-cols-1 gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading title="Materials" className="mb-5" />
            <ul className="flex flex-col gap-2.5">
              {product.materials.map((m) => (
                <li key={m} className="flex items-center gap-2.5 text-sm text-gray-mid">
                  <span className="h-1 w-1 rounded-full bg-gold" /> {m}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading title="Specifications" className="mb-5" />
            <dl className="divide-y divide-border-subtle">
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex items-center justify-between py-2.5 text-sm">
                  <dt className="text-gray-mid">{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-20 max-w-3xl">
          <SectionHeading title="Frequently Asked Questions" className="mb-6" />
          <Accordion>
            {product.faqs.map((faq) => (
              <AccordionItem key={faq.question} title={faq.question}>
                {faq.answer}
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-20">
          <SectionHeading title="Reviews" className="mb-8" />
          <Reviews product={product} />
        </div>

        <div className="mt-24">
          <RelatedProducts products={related} />
        </div>

        <div className="mt-24">
          <RecentlyViewed excludeSlug={product.slug} />
        </div>
      </Container>
    </>
  );
}
