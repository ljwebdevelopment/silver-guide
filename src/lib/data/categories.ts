import { Category } from "@/lib/types";

export const categories: Category[] = [
  {
    slug: "watches",
    name: "Watches",
    description: "Precision timepieces built on a foundation of minimalist design.",
    heroImage: "watches-hero",
  },
  {
    slug: "wallets",
    name: "Wallets",
    description: "Full-grain leather goods engineered for the modern everyday carry.",
    heroImage: "wallets-hero",
  },
  {
    slug: "sunglasses",
    name: "Sunglasses",
    description: "Polarized optics with hand-finished acetate and titanium frames.",
    heroImage: "sunglasses-hero",
  },
  {
    slug: "bracelets",
    name: "Bracelets",
    description: "Stainless steel and volcanic stone, stacked or worn alone.",
    heroImage: "bracelets-hero",
  },
  {
    slug: "rings",
    name: "Rings",
    description: "Tungsten, titanium and sterling silver bands built to last.",
    heroImage: "rings-hero",
  },
  {
    slug: "chains",
    name: "Chains",
    description: "Cuban, figaro and box chains in stainless steel and gold ion-plate.",
    heroImage: "chains-hero",
  },
  {
    slug: "belts",
    name: "Belts",
    description: "Reversible leather belts with brushed metal hardware.",
    heroImage: "belts-hero",
  },
  {
    slug: "gift-sets",
    name: "Gift Sets",
    description: "Curated pairings, boxed and ready to give.",
    heroImage: "gift-sets-hero",
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
