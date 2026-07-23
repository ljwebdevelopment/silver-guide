import { ProductReview } from "@/lib/types";

const names = [
  "James R.", "Marcus T.", "David L.", "Ethan W.", "Michael B.",
  "Chris P.", "Andrew K.", "Ryan S.", "Daniel F.", "Nathan C.",
  "Tyler M.", "Jordan H.", "Alex G.", "Brandon V.", "Kevin O.",
];

const bodies = [
  "Exceeded my expectations honestly. The build quality feels like it costs three times as much. Shipping took a little while but it was worth the wait.",
  "Bought this for myself after months of putting it off — wish I'd done it sooner. Fits perfectly and the packaging alone felt premium.",
  "Solid weight to it, doesn't feel hollow or cheap like other stuff I've bought online. Gets compliments every time I wear it.",
  "Exactly as pictured, maybe even better in person. Customer service was responsive when I had a sizing question.",
  "This is my second purchase from this brand. Consistent quality, no complaints. Will be back for more.",
  "Great gift for my brother — he wears it daily now. The finish hasn't scratched or faded after a couple months.",
  "Simple, understated, exactly the aesthetic I was going for. Not flashy, just well made.",
  "Took off a star only because delivery ran a bit longer than the estimate, but the product itself is excellent.",
];

const titles = [
  "Better than expected",
  "Worth every penny",
  "Exactly what I wanted",
  "Great daily piece",
  "Impressive build quality",
  "Would buy again",
  "Perfect gift",
  "Understated and premium",
];

export function generateReviews(seed: number, count = 4): ProductReview[] {
  const reviews: ProductReview[] = [];
  for (let i = 0; i < count; i++) {
    const idx = (seed + i * 3) % names.length;
    const bodyIdx = (seed + i * 5) % bodies.length;
    const titleIdx = (seed + i * 2) % titles.length;
    const rating = ([5, 5, 4, 5, 4, 5, 5, 3] as const)[(seed + i) % 8];
    const day = 3 + ((seed + i * 7) % 26);
    reviews.push({
      id: `r${seed}-${i}`,
      author: names[idx],
      rating,
      title: titles[titleIdx],
      body: bodies[bodyIdx],
      date: new Date(2026, (seed + i) % 6, day).toISOString(),
      verified: (seed + i) % 4 !== 0,
    });
  }
  return reviews;
}

export function averageRating(reviews: ProductReview[]) {
  if (!reviews.length) return 0;
  return (
    Math.round(
      (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length) * 10,
    ) / 10
  );
}
