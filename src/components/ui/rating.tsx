import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Rating({
  value,
  count,
  size = 14,
  className,
}: {
  value: number;
  count?: number;
  size?: number;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-1.5", className)} aria-label={`Rated ${value} out of 5 stars`}>
      <div className="flex items-center gap-0.5" role="img">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            width={size}
            height={size}
            strokeWidth={1}
            className={i < Math.round(value) ? "fill-gold text-gold" : "fill-transparent text-gray-mid/50"}
          />
        ))}
      </div>
      {typeof count === "number" && (
        <span className="text-xs text-gray-mid">({count})</span>
      )}
    </div>
  );
}
