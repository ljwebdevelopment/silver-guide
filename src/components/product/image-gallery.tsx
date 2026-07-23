"use client";

import { useRef, useState } from "react";
import { Play, ZoomIn } from "lucide-react";
import { Product } from "@/lib/types";
import { ProductMedia } from "@/components/ui/product-media";
import { cn } from "@/lib/utils";

export function ImageGallery({ product }: { product: Product }) {
  const items = [...product.images, ...(product.video ? [`video:${product.video}`] : [])];
  const [active, setActive] = useState(0);
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({});
  const [zooming, setZooming] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const activeItem = items[active];
  const isVideo = activeItem?.startsWith("video:");

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomStyle({ transformOrigin: `${x}% ${y}%` });
  }

  return (
    <div className="flex flex-col-reverse gap-4 sm:flex-row">
      <div className="flex shrink-0 gap-3 overflow-x-auto sm:w-20 sm:flex-col sm:overflow-visible">
        {items.map((item, i) => (
          <button
            key={item + i}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`View image ${i + 1}`}
            aria-pressed={active === i}
            className={cn(
              "relative h-16 w-16 shrink-0 overflow-hidden border sm:h-20 sm:w-20",
              active === i ? "border-charcoal dark:border-white" : "border-border-subtle opacity-70 hover:opacity-100",
            )}
          >
            {item.startsWith("video:") ? (
              <div className="flex h-full w-full items-center justify-center bg-black">
                <Play className="h-5 w-5 text-white" />
              </div>
            ) : (
              <ProductMedia category={product.category} imageKey={item} className="h-full w-full" iconClassName="h-5 w-5" />
            )}
          </button>
        ))}
      </div>

      <div
        ref={frameRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setZooming(true)}
        onMouseLeave={() => setZooming(false)}
        className="group relative aspect-square flex-1 cursor-zoom-in overflow-hidden bg-surface-muted"
      >
        {isVideo ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-black text-white">
            <Play className="h-10 w-10" strokeWidth={1} />
            <p className="text-xs tracking-wide text-white/70">Product video</p>
          </div>
        ) : (
          <ProductMedia
            category={product.category}
            imageKey={activeItem}
            style={zooming ? zoomStyle : undefined}
            className={cn("h-full w-full transition-transform duration-200 ease-out", zooming && "scale-[1.8]")}
            iconClassName="h-1/4 w-1/4"
          />
        )}
        {!isVideo && (
          <div className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 bg-background/90 px-2.5 py-1.5 text-[10px] tracking-wide uppercase opacity-0 transition-opacity group-hover:opacity-100">
            <ZoomIn className="h-3 w-3" /> Zoom
          </div>
        )}
      </div>
    </div>
  );
}
