import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { FeaturedCollections } from "@/components/home/featured-collections";
import { BestSellers } from "@/components/home/best-sellers";
import { NewArrivals } from "@/components/home/new-arrivals";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { Testimonials } from "@/components/home/testimonials";
import { InstagramGallery } from "@/components/home/instagram-gallery";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { FaqPreview } from "@/components/home/faq-preview";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Premium Men's Accessories — Watches, Wallets & More",
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedCollections />
      <BestSellers />
      <NewArrivals />
      <WhyChooseUs />
      <Testimonials />
      <InstagramGallery />
      <NewsletterSection />
      <FaqPreview />
    </>
  );
}
