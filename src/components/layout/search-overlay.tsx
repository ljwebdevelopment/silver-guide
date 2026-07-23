"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { searchProducts } from "@/lib/data/products";
import { ProductMedia } from "@/components/ui/product-media";
import { formatPrice } from "@/lib/utils";

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const results = searchProducts(query).slice(0, 6);

  function handleClose() {
    setQuery("");
    onClose();
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") handleClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-overlay backdrop-blur-sm"
          onClick={handleClose}
        >
          <motion.div
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="mx-auto mt-24 w-[92%] max-w-xl bg-surface p-2 shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-border-subtle px-4 py-3">
              <Search className="h-4 w-4 text-gray-mid" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search watches, wallets, sunglasses…"
                className="w-full bg-transparent text-sm outline-none placeholder:text-gray-mid"
                aria-label="Search products"
              />
              <button type="button" onClick={handleClose} aria-label="Close search">
                <X className="h-4 w-4 text-gray-mid" />
              </button>
            </div>

            {query.trim().length > 0 && (
              <div className="max-h-[60vh] overflow-y-auto p-2">
                {results.length === 0 ? (
                  <p className="p-6 text-center text-sm text-gray-mid">No results for “{query}”.</p>
                ) : (
                  results.map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.slug}`}
                      onClick={handleClose}
                      className="flex items-center gap-4 p-2 transition-colors hover:bg-surface-muted"
                    >
                      <ProductMedia
                        category={product.category}
                        imageKey={product.images[0]}
                        className="h-14 w-14 shrink-0"
                        iconClassName="h-6 w-6"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{product.name}</p>
                        <p className="text-xs text-gray-mid">{formatPrice(product.priceCents)}</p>
                      </div>
                    </Link>
                  ))
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
