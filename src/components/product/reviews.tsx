import { Product } from "@/lib/types";
import { Rating } from "@/components/ui/rating";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export function Reviews({ product }: { product: Product }) {
  const breakdown = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: product.reviews.filter((r) => r.rating === star).length,
  }));
  const total = product.reviews.length || 1;

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[280px_1fr]">
      <div>
        <div className="flex items-center gap-3">
          <span className="font-display text-4xl">{product.rating}</span>
          <div>
            <Rating value={product.rating} />
            <p className="mt-1 text-xs text-gray-mid">{product.reviewCount} reviews</p>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-2">
          {breakdown.map((b) => (
            <div key={b.star} className="flex items-center gap-2 text-xs text-gray-mid">
              <span className="w-3">{b.star}</span>
              <div className="h-1.5 flex-1 bg-surface-muted">
                <div className="h-full bg-gold" style={{ width: `${(b.count / total) * 100}%` }} />
              </div>
              <span className="w-6 text-right">{b.count}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="divide-y divide-border-subtle">
        {product.reviews.map((review) => (
          <div key={review.id} className="py-6 first:pt-0">
            <div className="mb-2 flex items-center justify-between">
              <Rating value={review.rating} size={13} />
              <span className="text-xs text-gray-mid">{formatDate(review.date)}</span>
            </div>
            <h4 className="mb-1 text-sm font-medium">{review.title}</h4>
            <p className="text-sm leading-relaxed text-gray-mid">{review.body}</p>
            <p className="mt-2 text-xs text-gray-mid">
              {review.author} {review.verified && <span className="text-gold">· Verified Buyer</span>}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
