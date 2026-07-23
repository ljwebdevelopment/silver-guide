import { Product } from "@/lib/types";
import { generateReviews, averageRating } from "@/lib/data/reviews";

const shippingFaq = {
  question: "How long does shipping take?",
  answer:
    "Orders are processed within 1–3 business days and typically arrive within 7–14 business days depending on your location. You'll receive tracking as soon as your order ships.",
};

const careFaqDefault = {
  question: "How do I care for this piece?",
  answer:
    "Wipe clean with a soft, dry cloth after each wear. Avoid prolonged contact with water, perfume, and harsh chemicals to preserve the finish.",
};

const warrantyFaq = {
  question: "Is this covered by a warranty?",
  answer:
    "Every piece includes our 12-month craftsmanship warranty against manufacturing defects, plus a 30-day fit-and-feel return window.",
};

function build(
  partial: Omit<Product, "reviews" | "rating" | "reviewCount"> & { seed: number },
): Product {
  const { seed, ...rest } = partial;
  const reviews = generateReviews(seed);
  return {
    ...rest,
    reviews,
    rating: averageRating(reviews),
    reviewCount: reviews.length + seed * 7 + 12,
  };
}

export const products: Product[] = [
  // ---------------- WATCHES ----------------
  build({
    id: "w1",
    slug: "meridian-chrono-steel",
    name: "Meridian Chronograph — Steel",
    category: "watches",
    tagline: "A precision chronograph with a brushed stainless case.",
    description:
      "The Meridian Chronograph pairs a Japanese quartz movement with a brushed 42mm stainless steel case and sapphire-coated crystal. Designed for the boardroom and the weekend alike, it's the kind of watch you stop thinking about and start relying on.",
    priceCents: 14900,
    compareAtCents: 21900,
    images: ["watch-1-a", "watch-1-b", "watch-1-c", "watch-1-d"],
    video: "watch-1-video",
    variants: [
      { id: "w1-black", name: "Matte Black", sku: "MER-CHR-BLK", swatch: "#17171a", inStock: true },
      { id: "w1-silver", name: "Brushed Silver", sku: "MER-CHR-SLV", swatch: "#c7c9cc", inStock: true },
      { id: "w1-gold", name: "Gold Ion-Plate", sku: "MER-CHR-GLD", swatch: "#a9852f", inStock: true },
    ],
    materials: ["316L stainless steel case", "Genuine leather strap", "Sapphire-coated mineral crystal", "Japanese quartz movement"],
    specs: [
      { label: "Case diameter", value: "42mm" },
      { label: "Case thickness", value: "10.5mm" },
      { label: "Water resistance", value: "5 ATM" },
      { label: "Movement", value: "Miyota quartz chronograph" },
      { label: "Strap width", value: "22mm" },
    ],
    bestSeller: true,
    featured: true,
    weightGrams: 120,
    faqs: [shippingFaq, careFaqDefault, warrantyFaq],
    relatedSlugs: ["harbor-automatic-two-tone", "field-watch-canvas"],
    seed: 1,
  }),
  build({
    id: "w2",
    slug: "harbor-automatic-two-tone",
    name: "Harbor Automatic — Two-Tone",
    category: "watches",
    tagline: "Self-winding automatic movement with an exhibition case back.",
    description:
      "No battery, no winding — the Harbor Automatic runs on the motion of your wrist. A two-tone stainless bracelet and exhibition case back give a glimpse of the mechanical movement inside.",
    priceCents: 21900,
    images: ["watch-2-a", "watch-2-b", "watch-2-c"],
    variants: [
      { id: "w2-twotone", name: "Two-Tone", sku: "HAR-AUTO-TT", swatch: "#a9852f", inStock: true },
      { id: "w2-black", name: "Full Black", sku: "HAR-AUTO-BLK", swatch: "#17171a", inStock: true },
    ],
    materials: ["316L stainless steel", "Stainless steel bracelet", "Sapphire crystal", "Automatic self-winding movement"],
    specs: [
      { label: "Case diameter", value: "40mm" },
      { label: "Water resistance", value: "3 ATM" },
      { label: "Movement", value: "Automatic, 21 jewels" },
      { label: "Power reserve", value: "40 hours" },
    ],
    newArrival: true,
    featured: true,
    weightGrams: 145,
    faqs: [shippingFaq, careFaqDefault, warrantyFaq],
    relatedSlugs: ["meridian-chrono-steel", "field-watch-canvas"],
    seed: 2,
  }),
  build({
    id: "w3",
    slug: "field-watch-canvas",
    name: "Field Watch — Olive Canvas",
    category: "watches",
    tagline: "Minimalist dial, rugged canvas strap.",
    description:
      "Inspired by military field watches, this piece strips things back to the essentials: a clean dial, luminous hands, and a durable canvas strap that only gets better with age.",
    priceCents: 9900,
    compareAtCents: 13900,
    images: ["watch-3-a", "watch-3-b"],
    variants: [
      { id: "w3-olive", name: "Olive Canvas", sku: "FLD-WCH-OLV", swatch: "#5c5c46", inStock: true },
      { id: "w3-black", name: "Black Canvas", sku: "FLD-WCH-BLK", swatch: "#17171a", inStock: true },
    ],
    materials: ["Stainless steel case", "Canvas strap", "Mineral crystal"],
    specs: [
      { label: "Case diameter", value: "38mm" },
      { label: "Water resistance", value: "3 ATM" },
      { label: "Movement", value: "Quartz" },
    ],
    bestSeller: true,
    weightGrams: 70,
    faqs: [shippingFaq, careFaqDefault, warrantyFaq],
    relatedSlugs: ["meridian-chrono-steel", "harbor-automatic-two-tone"],
    seed: 3,
  }),
  build({
    id: "w4",
    slug: "obsidian-minimalist",
    name: "Obsidian Minimalist",
    category: "watches",
    tagline: "An all-black slim-profile dress watch.",
    description:
      "A monochrome silhouette with a domed sapphire-coated crystal and a slim 7mm case. Obsidian slides under a cuff without a hint of bulk.",
    priceCents: 12900,
    images: ["watch-4-a", "watch-4-b", "watch-4-c"],
    variants: [
      { id: "w4-black", name: "All Black", sku: "OBS-MIN-BLK", swatch: "#17171a", inStock: true },
    ],
    materials: ["Matte black stainless steel", "Vegan leather strap", "Sapphire-coated crystal"],
    specs: [
      { label: "Case diameter", value: "40mm" },
      { label: "Case thickness", value: "7mm" },
      { label: "Water resistance", value: "3 ATM" },
    ],
    weightGrams: 65,
    faqs: [shippingFaq, careFaqDefault, warrantyFaq],
    relatedSlugs: ["meridian-chrono-steel", "field-watch-canvas"],
    seed: 4,
  }),

  // ---------------- WALLETS ----------------
  build({
    id: "wa1",
    slug: "bifold-full-grain-brown",
    name: "Bifold Wallet — Cognac Leather",
    category: "wallets",
    tagline: "Full-grain leather that ages into a rich patina.",
    description:
      "Hand-cut from a single piece of full-grain leather and finished with hand-stitched edges. Six card slots, a billfold pocket, and a profile slim enough for a front pocket.",
    priceCents: 6900,
    compareAtCents: 8900,
    images: ["wallet-1-a", "wallet-1-b", "wallet-1-c"],
    variants: [
      { id: "wa1-cognac", name: "Cognac", sku: "BIF-LTHR-COG", swatch: "#8a5a34", inStock: true },
      { id: "wa1-black", name: "Black", sku: "BIF-LTHR-BLK", swatch: "#17171a", inStock: true },
      { id: "wa1-espresso", name: "Espresso", sku: "BIF-LTHR-ESP", swatch: "#4a3324", inStock: true },
    ],
    materials: ["Full-grain leather", "YKK-grade stitching", "RFID-blocking lining"],
    specs: [
      { label: "Card slots", value: "6" },
      { label: "Dimensions", value: "4.4 x 3.5 in (folded)" },
      { label: "RFID protection", value: "Yes" },
    ],
    bestSeller: true,
    featured: true,
    weightGrams: 85,
    faqs: [shippingFaq, careFaqDefault, warrantyFaq],
    relatedSlugs: ["cardholder-minimalist", "money-clip-slim"],
    seed: 5,
  }),
  build({
    id: "wa2",
    slug: "cardholder-minimalist",
    name: "Minimalist Cardholder",
    category: "wallets",
    tagline: "A slim front-pocket card case for the essentials.",
    description:
      "For the man who's done carrying a brick in his pocket. Holds up to 8 cards and folded cash with a discreet pull-tab for easy access.",
    priceCents: 4500,
    images: ["wallet-2-a", "wallet-2-b"],
    variants: [
      { id: "wa2-black", name: "Black", sku: "CH-MIN-BLK", swatch: "#17171a", inStock: true },
      { id: "wa2-cognac", name: "Cognac", sku: "CH-MIN-COG", swatch: "#8a5a34", inStock: true },
    ],
    materials: ["Full-grain leather", "RFID-blocking lining"],
    specs: [
      { label: "Card slots", value: "8" },
      { label: "Dimensions", value: "3.3 x 2.2 in" },
      { label: "RFID protection", value: "Yes" },
    ],
    bestSeller: true,
    weightGrams: 40,
    faqs: [shippingFaq, careFaqDefault, warrantyFaq],
    relatedSlugs: ["bifold-full-grain-brown", "money-clip-slim"],
    seed: 6,
  }),
  build({
    id: "wa3",
    slug: "money-clip-slim",
    name: "Slim Money Clip Wallet",
    category: "wallets",
    tagline: "Leather card sleeve with a stainless money clip.",
    description:
      "A leather sleeve for four essential cards, backed by a spring-loaded stainless steel money clip that keeps folded bills secure and accessible.",
    priceCents: 5500,
    images: ["wallet-3-a", "wallet-3-b"],
    variants: [
      { id: "wa3-black", name: "Black", sku: "MC-SLM-BLK", swatch: "#17171a", inStock: true },
    ],
    materials: ["Full-grain leather", "Stainless steel clip"],
    specs: [
      { label: "Card slots", value: "4" },
      { label: "Clip material", value: "Stainless steel" },
    ],
    newArrival: true,
    weightGrams: 55,
    faqs: [shippingFaq, careFaqDefault, warrantyFaq],
    relatedSlugs: ["bifold-full-grain-brown", "cardholder-minimalist"],
    seed: 7,
  }),

  // ---------------- SUNGLASSES ----------------
  build({
    id: "s1",
    slug: "aviator-polarized-gunmetal",
    name: "Aviator — Gunmetal Polarized",
    category: "sunglasses",
    tagline: "A classic silhouette in brushed gunmetal.",
    description:
      "Polarized lenses cut glare without distorting color, set in a lightweight gunmetal frame with adjustable nose pads for an all-day fit.",
    priceCents: 8900,
    compareAtCents: 11900,
    images: ["sun-1-a", "sun-1-b", "sun-1-c"],
    variants: [
      { id: "s1-gunmetal", name: "Gunmetal / Grey", sku: "AVI-POL-GUN", swatch: "#4a4c50", inStock: true },
      { id: "s1-gold", name: "Gold / Brown", sku: "AVI-POL-GLD", swatch: "#a9852f", inStock: true },
    ],
    materials: ["Alloy frame", "Polarized TAC lenses", "UV400 protection"],
    specs: [
      { label: "Lens width", value: "58mm" },
      { label: "UV protection", value: "UV400" },
      { label: "Polarized", value: "Yes" },
    ],
    bestSeller: true,
    featured: true,
    weightGrams: 30,
    faqs: [shippingFaq, careFaqDefault, warrantyFaq],
    relatedSlugs: ["acetate-square-matte-black", "titanium-sport-wrap"],
    seed: 8,
  }),
  build({
    id: "s2",
    slug: "acetate-square-matte-black",
    name: "Square Acetate — Matte Black",
    category: "sunglasses",
    tagline: "Hand-finished Italian acetate, squared profile.",
    description:
      "A bold square frame hand-cut from Italian acetate and finished matte black. Comes with a polarized grey-green lens tuned for everyday glare.",
    priceCents: 9900,
    images: ["sun-2-a", "sun-2-b"],
    variants: [
      { id: "s2-black", name: "Matte Black", sku: "SQ-ACT-BLK", swatch: "#17171a", inStock: true },
      { id: "s2-tortoise", name: "Tortoise", sku: "SQ-ACT-TRT", swatch: "#6b4a2a", inStock: true },
    ],
    materials: ["Italian acetate", "Polarized lenses", "UV400 protection"],
    specs: [
      { label: "Lens width", value: "54mm" },
      { label: "UV protection", value: "UV400" },
    ],
    newArrival: true,
    weightGrams: 28,
    faqs: [shippingFaq, careFaqDefault, warrantyFaq],
    relatedSlugs: ["aviator-polarized-gunmetal", "titanium-sport-wrap"],
    seed: 9,
  }),
  build({
    id: "s3",
    slug: "titanium-sport-wrap",
    name: "Titanium Sport Wrap",
    category: "sunglasses",
    tagline: "Featherweight titanium built for movement.",
    description:
      "A wraparound profile built from flexible titanium alloy for anyone who doesn't stop moving. Rubberized grips keep it locked in through a run or a ride.",
    priceCents: 10900,
    images: ["sun-3-a", "sun-3-b"],
    variants: [
      { id: "s3-black", name: "Black / Smoke", sku: "TI-SPT-BLK", swatch: "#17171a", inStock: true },
    ],
    materials: ["Titanium alloy frame", "Polarized lenses"],
    specs: [
      { label: "Lens width", value: "60mm" },
      { label: "Weight", value: "22g" },
    ],
    weightGrams: 22,
    faqs: [shippingFaq, careFaqDefault, warrantyFaq],
    relatedSlugs: ["aviator-polarized-gunmetal", "acetate-square-matte-black"],
    seed: 10,
  }),

  // ---------------- BRACELETS ----------------
  build({
    id: "br1",
    slug: "cuban-link-steel",
    name: "Cuban Link Bracelet — Steel",
    category: "bracelets",
    tagline: "Solid stainless steel, tarnish-free.",
    description:
      "A dense Cuban link chain in solid 316L stainless steel. Won't tarnish, fade, or turn your wrist green — built for daily wear.",
    priceCents: 5900,
    compareAtCents: 7900,
    images: ["brace-1-a", "brace-1-b"],
    variants: [
      { id: "br1-silver", name: "Steel", sku: "CUB-STL-SLV", swatch: "#c7c9cc", inStock: true },
      { id: "br1-black", name: "Black Ion-Plate", sku: "CUB-STL-BLK", swatch: "#17171a", inStock: true },
      { id: "br1-gold", name: "Gold Ion-Plate", sku: "CUB-STL-GLD", swatch: "#a9852f", inStock: true },
    ],
    materials: ["316L stainless steel"],
    specs: [
      { label: "Width", value: "8mm" },
      { label: "Length", value: "8.5 in" },
      { label: "Clasp", value: "Box clasp" },
    ],
    bestSeller: true,
    weightGrams: 45,
    faqs: [shippingFaq, careFaqDefault, warrantyFaq],
    relatedSlugs: ["volcanic-stone-beaded", "leather-wrap-bracelet"],
    seed: 11,
  }),
  build({
    id: "br2",
    slug: "volcanic-stone-beaded",
    name: "Volcanic Stone Beaded Bracelet",
    category: "bracelets",
    tagline: "Matte lava stone with a brushed steel accent bead.",
    description:
      "Natural volcanic stone beads on an elastic cord, finished with a single brushed stainless accent bead. Stacks well with the Cuban Link or wears alone.",
    priceCents: 2900,
    images: ["brace-2-a", "brace-2-b"],
    variants: [
      { id: "br2-black", name: "Matte Black", sku: "VLC-STN-BLK", swatch: "#17171a", inStock: true },
      { id: "br2-grey", name: "Grey", sku: "VLC-STN-GRY", swatch: "#8a8a86", inStock: true },
    ],
    materials: ["Natural volcanic stone", "Stainless steel accent bead", "Elastic cord"],
    specs: [
      { label: "Bead size", value: "8mm" },
      { label: "Fit", value: "One size, stretch fit" },
    ],
    newArrival: true,
    weightGrams: 20,
    faqs: [shippingFaq, careFaqDefault, warrantyFaq],
    relatedSlugs: ["cuban-link-steel", "leather-wrap-bracelet"],
    seed: 12,
  }),
  build({
    id: "br3",
    slug: "leather-wrap-bracelet",
    name: "Leather Wrap Bracelet",
    category: "bracelets",
    tagline: "Braided leather with a magnetic steel clasp.",
    description:
      "Braided full-grain leather wraps the wrist twice and closes with a magnetic stainless clasp — on in one motion, off in one motion.",
    priceCents: 3400,
    images: ["brace-3-a", "brace-3-b"],
    variants: [
      { id: "br3-brown", name: "Brown", sku: "LTH-WRP-BRN", swatch: "#5a3c24", inStock: true },
      { id: "br3-black", name: "Black", sku: "LTH-WRP-BLK", swatch: "#17171a", inStock: true },
    ],
    materials: ["Full-grain leather", "Stainless steel magnetic clasp"],
    specs: [
      { label: "Length", value: "8.7 in (double wrap)" },
    ],
    weightGrams: 25,
    faqs: [shippingFaq, careFaqDefault, warrantyFaq],
    relatedSlugs: ["cuban-link-steel", "volcanic-stone-beaded"],
    seed: 13,
  }),

  // ---------------- RINGS ----------------
  build({
    id: "ri1",
    slug: "tungsten-brushed-band",
    name: "Brushed Tungsten Band",
    category: "rings",
    tagline: "Nearly scratch-proof, permanently brushed finish.",
    description:
      "Tungsten carbide is four times harder than titanium, so this band keeps its brushed finish through years of daily wear without a trip to the jeweler.",
    priceCents: 4900,
    compareAtCents: 6500,
    images: ["ring-1-a", "ring-1-b"],
    variants: [
      { id: "ri1-8", name: "Size 8", sku: "TNG-BND-08", inStock: true },
      { id: "ri1-9", name: "Size 9", sku: "TNG-BND-09", inStock: true },
      { id: "ri1-10", name: "Size 10", sku: "TNG-BND-10", inStock: true },
      { id: "ri1-11", name: "Size 11", sku: "TNG-BND-11", inStock: true },
      { id: "ri1-12", name: "Size 12", sku: "TNG-BND-12", inStock: true },
    ],
    materials: ["Tungsten carbide"],
    specs: [
      { label: "Width", value: "8mm" },
      { label: "Finish", value: "Brushed matte" },
      { label: "Hardness", value: "9 on Mohs scale" },
    ],
    bestSeller: true,
    weightGrams: 12,
    faqs: [
      { question: "How do I find my ring size?", answer: "Measure the inside diameter of a ring that already fits and match it to our size chart on the product page, or use a printable ring sizer." },
      shippingFaq,
      warrantyFaq,
    ],
    relatedSlugs: ["titanium-signet", "silver-hammered-band"],
    seed: 14,
  }),
  build({
    id: "ri2",
    slug: "titanium-signet",
    name: "Titanium Signet Ring",
    category: "rings",
    tagline: "A modern take on the classic signet.",
    description:
      "Lightweight titanium with a brushed flat face and polished edges — the signet ring reimagined for someone who wears it every day, not just on special occasions.",
    priceCents: 5900,
    images: ["ring-2-a", "ring-2-b"],
    variants: [
      { id: "ri2-9", name: "Size 9", sku: "TI-SIG-09", inStock: true },
      { id: "ri2-10", name: "Size 10", sku: "TI-SIG-10", inStock: true },
      { id: "ri2-11", name: "Size 11", sku: "TI-SIG-11", inStock: true },
    ],
    materials: ["Titanium"],
    specs: [
      { label: "Width", value: "9mm" },
      { label: "Finish", value: "Brushed with polished edge" },
    ],
    newArrival: true,
    weightGrams: 8,
    faqs: [
      { question: "How do I find my ring size?", answer: "Measure the inside diameter of a ring that already fits and match it to our size chart on the product page, or use a printable ring sizer." },
      shippingFaq,
      warrantyFaq,
    ],
    relatedSlugs: ["tungsten-brushed-band", "silver-hammered-band"],
    seed: 15,
  }),
  build({
    id: "ri3",
    slug: "silver-hammered-band",
    name: "Sterling Silver Hammered Band",
    category: "rings",
    tagline: "Hand-hammered texture in solid sterling silver.",
    description:
      "Each band is individually hand-hammered, so the texture is never quite the same twice. Solid sterling silver with a satin finish.",
    priceCents: 4400,
    images: ["ring-3-a", "ring-3-b"],
    variants: [
      { id: "ri3-9", name: "Size 9", sku: "AG-HAM-09", inStock: true },
      { id: "ri3-10", name: "Size 10", sku: "AG-HAM-10", inStock: true },
      { id: "ri3-11", name: "Size 11", sku: "AG-HAM-11", inStock: false },
    ],
    materials: ["925 sterling silver"],
    specs: [
      { label: "Width", value: "6mm" },
      { label: "Finish", value: "Hand-hammered satin" },
    ],
    weightGrams: 6,
    faqs: [
      { question: "How do I find my ring size?", answer: "Measure the inside diameter of a ring that already fits and match it to our size chart on the product page, or use a printable ring sizer." },
      shippingFaq,
      warrantyFaq,
    ],
    relatedSlugs: ["tungsten-brushed-band", "titanium-signet"],
    seed: 16,
  }),

  // ---------------- CHAINS ----------------
  build({
    id: "c1",
    slug: "cuban-chain-gold-ion",
    name: "Cuban Chain — Gold Ion-Plate",
    category: "chains",
    tagline: "Heavyweight Cuban links, gold ion-plated steel.",
    description:
      "A substantial 6mm Cuban link chain in gold ion-plated stainless steel — the plating is fused at a molecular level, so it resists fading far longer than standard gold plating.",
    priceCents: 7900,
    compareAtCents: 9900,
    images: ["chain-1-a", "chain-1-b"],
    variants: [
      { id: "c1-20", name: "20 in", sku: "CUB-CHN-20", inStock: true },
      { id: "c1-22", name: "22 in", sku: "CUB-CHN-22", inStock: true },
      { id: "c1-24", name: "24 in", sku: "CUB-CHN-24", inStock: true },
    ],
    materials: ["Stainless steel, gold ion-plated"],
    specs: [
      { label: "Width", value: "6mm" },
      { label: "Clasp", value: "Lobster clasp" },
      { label: "Plating", value: "18k gold ion-plate" },
    ],
    bestSeller: true,
    featured: true,
    weightGrams: 55,
    faqs: [shippingFaq, careFaqDefault, warrantyFaq],
    relatedSlugs: ["figaro-chain-silver", "box-chain-black"],
    seed: 17,
  }),
  build({
    id: "c2",
    slug: "figaro-chain-silver",
    name: "Figaro Chain — Silver",
    category: "chains",
    tagline: "Classic figaro pattern in solid stainless steel.",
    description:
      "The alternating link pattern of a true figaro chain, in a polished stainless steel that won't tarnish. A timeless piece that layers well or stands alone.",
    priceCents: 5400,
    images: ["chain-2-a", "chain-2-b"],
    variants: [
      { id: "c2-20", name: "20 in", sku: "FIG-CHN-20", inStock: true },
      { id: "c2-22", name: "22 in", sku: "FIG-CHN-22", inStock: true },
    ],
    materials: ["316L stainless steel"],
    specs: [
      { label: "Width", value: "5mm" },
      { label: "Clasp", value: "Lobster clasp" },
    ],
    weightGrams: 48,
    faqs: [shippingFaq, careFaqDefault, warrantyFaq],
    relatedSlugs: ["cuban-chain-gold-ion", "box-chain-black"],
    seed: 18,
  }),
  build({
    id: "c3",
    slug: "box-chain-black",
    name: "Box Chain — Matte Black",
    category: "chains",
    tagline: "Understated matte black box chain.",
    description:
      "A slim box chain finished matte black for a piece that reads more understated everyday than statement jewelry. Pairs naturally with the pendant of your choice.",
    priceCents: 4400,
    images: ["chain-3-a", "chain-3-b"],
    variants: [
      { id: "c3-20", name: "20 in", sku: "BOX-CHN-20", inStock: true },
      { id: "c3-24", name: "24 in", sku: "BOX-CHN-24", inStock: true },
    ],
    materials: ["Stainless steel, matte black ion-plate"],
    specs: [
      { label: "Width", value: "3mm" },
      { label: "Clasp", value: "Spring ring clasp" },
    ],
    newArrival: true,
    weightGrams: 30,
    faqs: [shippingFaq, careFaqDefault, warrantyFaq],
    relatedSlugs: ["cuban-chain-gold-ion", "figaro-chain-silver"],
    seed: 19,
  }),

  // ---------------- BELTS ----------------
  build({
    id: "be1",
    slug: "reversible-leather-belt",
    name: "Reversible Leather Belt",
    category: "belts",
    tagline: "Black on one side, brown on the other.",
    description:
      "One belt, two looks. A reversible strap in full-grain leather with a brushed nickel buckle that rotates to switch between black and brown in seconds.",
    priceCents: 5900,
    compareAtCents: 7500,
    images: ["belt-1-a", "belt-1-b"],
    variants: [
      { id: "be1-32", name: "32 in", sku: "REV-BLT-32", inStock: true },
      { id: "be1-34", name: "34 in", sku: "REV-BLT-34", inStock: true },
      { id: "be1-36", name: "36 in", sku: "REV-BLT-36", inStock: true },
      { id: "be1-38", name: "38 in", sku: "REV-BLT-38", inStock: true },
    ],
    materials: ["Full-grain leather", "Brushed nickel buckle"],
    specs: [
      { label: "Width", value: "1.35 in" },
      { label: "Buckle", value: "Rotating reversible" },
    ],
    bestSeller: true,
    weightGrams: 180,
    faqs: [shippingFaq, careFaqDefault, warrantyFaq],
    relatedSlugs: ["woven-canvas-belt", "dress-belt-black"],
    seed: 20,
  }),
  build({
    id: "be2",
    slug: "dress-belt-black",
    name: "Dress Belt — Black",
    category: "belts",
    tagline: "A slim profile built for tailored trousers.",
    description:
      "A slim 1.1-inch strap in polished black leather with a minimal frame buckle — built specifically to sit right under a tailored jacket.",
    priceCents: 4900,
    images: ["belt-2-a", "belt-2-b"],
    variants: [
      { id: "be2-32", name: "32 in", sku: "DRS-BLT-32", inStock: true },
      { id: "be2-34", name: "34 in", sku: "DRS-BLT-34", inStock: true },
      { id: "be2-36", name: "36 in", sku: "DRS-BLT-36", inStock: true },
    ],
    materials: ["Full-grain leather", "Polished steel buckle"],
    specs: [
      { label: "Width", value: "1.1 in" },
    ],
    weightGrams: 150,
    faqs: [shippingFaq, careFaqDefault, warrantyFaq],
    relatedSlugs: ["reversible-leather-belt", "woven-canvas-belt"],
    seed: 21,
  }),
  build({
    id: "be3",
    slug: "woven-canvas-belt",
    name: "Woven Canvas Belt",
    category: "belts",
    tagline: "Casual webbing with a leather-trimmed buckle.",
    description:
      "A durable woven canvas strap with a slide buckle wrapped in leather — built for weekends, road trips, and everything in between.",
    priceCents: 3400,
    images: ["belt-3-a", "belt-3-b"],
    variants: [
      { id: "be3-onesize", name: "Adjustable, One Size", sku: "WVN-BLT-OS", inStock: true },
    ],
    materials: ["Woven cotton canvas", "Leather trim", "Metal slide buckle"],
    specs: [
      { label: "Width", value: "1.5 in" },
      { label: "Fit", value: "Adjustable up to 44 in" },
    ],
    newArrival: true,
    weightGrams: 110,
    faqs: [shippingFaq, careFaqDefault, warrantyFaq],
    relatedSlugs: ["reversible-leather-belt", "dress-belt-black"],
    seed: 22,
  }),

  // ---------------- GIFT SETS ----------------
  build({
    id: "g1",
    slug: "the-essentials-gift-set",
    name: "The Essentials Set — Watch & Bracelet",
    category: "gift-sets",
    tagline: "Our field watch, paired with the Cuban link bracelet.",
    description:
      "A curated pairing of the Field Watch and Cuban Link bracelet, boxed together in a magnetic-close gift box lined with felt. Ready to give, no wrapping required.",
    priceCents: 12900,
    compareAtCents: 15800,
    images: ["gift-1-a", "gift-1-b", "gift-1-c"],
    variants: [
      { id: "g1-black", name: "Black Edition", sku: "GFT-ESS-BLK", swatch: "#17171a", inStock: true },
    ],
    materials: ["Stainless steel", "Canvas strap", "Gift box with magnetic close"],
    specs: [
      { label: "Includes", value: "1 watch, 1 bracelet, gift box" },
    ],
    featured: true,
    weightGrams: 220,
    faqs: [shippingFaq, careFaqDefault, warrantyFaq],
    relatedSlugs: ["the-weekender-gift-set", "field-watch-canvas"],
    seed: 23,
  }),
  build({
    id: "g2",
    slug: "the-weekender-gift-set",
    name: "The Weekender Set — Wallet & Belt",
    category: "gift-sets",
    tagline: "Matching cognac leather wallet and belt.",
    description:
      "The Bifold Wallet and Reversible Belt in matching cognac leather, presented in a rigid gift box. A complete leather goods upgrade in one order.",
    priceCents: 9900,
    compareAtCents: 12400,
    images: ["gift-2-a", "gift-2-b"],
    variants: [
      { id: "g2-cognac", name: "Cognac", sku: "GFT-WKD-COG", swatch: "#8a5a34", inStock: true },
    ],
    materials: ["Full-grain leather", "Gift box"],
    specs: [
      { label: "Includes", value: "1 wallet, 1 belt, gift box" },
    ],
    newArrival: true,
    weightGrams: 300,
    faqs: [shippingFaq, careFaqDefault, warrantyFaq],
    relatedSlugs: ["the-essentials-gift-set", "bifold-full-grain-brown"],
    seed: 24,
  }),
  build({
    id: "g3",
    slug: "the-finishing-touches-set",
    name: "The Finishing Touches Set — Ring & Chain",
    category: "gift-sets",
    tagline: "Titanium signet ring and matte black chain.",
    description:
      "A modern pairing built for daily wear: the Titanium Signet ring and matte black Box Chain, boxed together for an effortless gift.",
    priceCents: 8900,
    images: ["gift-3-a", "gift-3-b"],
    variants: [
      { id: "g3-10", name: "Ring Size 10", sku: "GFT-FIN-10", inStock: true },
      { id: "g3-11", name: "Ring Size 11", sku: "GFT-FIN-11", inStock: true },
    ],
    materials: ["Titanium", "Stainless steel", "Gift box"],
    specs: [
      { label: "Includes", value: "1 ring, 1 chain, gift box" },
    ],
    weightGrams: 90,
    faqs: [shippingFaq, careFaqDefault, warrantyFaq],
    relatedSlugs: ["the-essentials-gift-set", "titanium-signet"],
    seed: 25,
  }),
];

export function getAllProducts() {
  return products;
}

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string) {
  return products.filter((p) => p.category === category);
}

export function getBestSellers() {
  return products.filter((p) => p.bestSeller);
}

export function getNewArrivals() {
  return products.filter((p) => p.newArrival);
}

export function getFeatured() {
  return products.filter((p) => p.featured);
}

export function getRelatedProducts(product: Product) {
  if (product.relatedSlugs?.length) {
    return product.relatedSlugs
      .map((slug) => getProductBySlug(slug))
      .filter((p): p is Product => Boolean(p));
  }
  return getProductsByCategory(product.category).filter((p) => p.id !== product.id).slice(0, 4);
}

export function searchProducts(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.materials.some((m) => m.toLowerCase().includes(q)),
  );
}
