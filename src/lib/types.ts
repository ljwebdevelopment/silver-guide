export type CategorySlug =
  | "watches"
  | "wallets"
  | "sunglasses"
  | "bracelets"
  | "rings"
  | "chains"
  | "belts"
  | "gift-sets";

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  heroImage: string;
}

export interface ProductVariant {
  id: string;
  name: string; // e.g. "Midnight Black"
  sku: string;
  swatch?: string; // hex color for swatch UI
  priceCents?: number; // overrides product price if set
  compareAtCents?: number;
  inStock: boolean;
  image?: string;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  body: string;
  date: string;
  verified: boolean;
}

export interface ProductSpec {
  label: string;
  value: string;
}

/**
 * Product shape is intentionally close to a normalized CJ Dropshipping SKU
 * record (pid / vid / sku / weight / inventory) so the CJ sync layer in
 * lib/cj-dropshipping.ts can map 1:1 onto it without a translation step.
 */
export interface Product {
  id: string;
  cjProductId?: string; // CJ Dropshipping product id (pid) once sourced live
  slug: string;
  name: string;
  category: CategorySlug;
  tagline: string;
  description: string;
  priceCents: number;
  compareAtCents?: number;
  images: string[];
  video?: string;
  variants: ProductVariant[];
  materials: string[];
  specs: ProductSpec[];
  reviews: ProductReview[];
  rating: number;
  reviewCount: number;
  bestSeller?: boolean;
  newArrival?: boolean;
  featured?: boolean;
  weightGrams: number;
  faqs: { question: string; answer: string }[];
  relatedSlugs?: string[];
}

export interface CartLine {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface Address {
  id: string;
  fullName: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
  isDefault?: boolean;
}

export interface Order {
  id: string;
  date: string;
  status: "processing" | "shipped" | "delivered" | "returned";
  total: number;
  trackingNumber?: string;
  items: { name: string; image: string; category: CategorySlug; quantity: number; priceCents: number }[];
}
