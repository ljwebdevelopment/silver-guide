import { categoryIcons } from "@/lib/category-icons";
import { CategorySlug } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ProductMediaProps {
  category: CategorySlug;
  imageKey: string;
  className?: string;
  iconClassName?: string;
  style?: React.CSSProperties;
}

const gradients = [
  "from-[#1c1c1e] via-[#2a2a2d] to-[#0c0c0d]",
  "from-[#26262a] via-[#1a1a1c] to-[#0c0c0d]",
  "from-[#20201f] via-[#2a2621] to-[#0c0c0d]",
];

function hash(input: string) {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = (h << 5) - h + input.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

/**
 * Studio-style placeholder art for a product image slot. Real photography
 * (CJ Dropshipping / studio shoots) drops in by pointing `Product.images`
 * at real URLs — see components/ui/product-media.tsx usage in
 * product-card.tsx and image-gallery.tsx, both of which render this
 * fallback whenever an image entry isn't a resolvable http(s) URL yet.
 */
export function ProductMedia({ category, imageKey, className, iconClassName, style }: ProductMediaProps) {
  const Icon = categoryIcons[category];
  const gradient = gradients[hash(imageKey) % gradients.length];

  return (
    <div
      style={style}
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-gradient-to-br",
        gradient,
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="pointer-events-none absolute inset-6 rounded-[2px] border border-white/10" />
      <Icon
        strokeWidth={0.75}
        className={cn("relative h-1/3 w-1/3 text-[var(--gold-soft)] opacity-80", iconClassName)}
      />
    </div>
  );
}
