"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SlidersHorizontal, Search, X } from "lucide-react";
import { Product } from "@/lib/types";
import { ProductCard } from "@/components/product/product-card";
import { FiltersSidebar, ShopFilters } from "@/components/shop/filters-sidebar";
import { SortDropdown, SortOption } from "@/components/shop/sort-dropdown";
import { Pagination } from "@/components/shop/pagination";

const PAGE_SIZE = 8;

export function ShopPageClient({
  products,
  showCategoryFilter = false,
}: {
  products: Product[];
  showCategoryFilter?: boolean;
}) {
  const maxPrice = useMemo(
    () => Math.max(...products.map((p) => p.priceCents), 10000),
    [products],
  );
  const availableMaterials = useMemo(
    () => Array.from(new Set(products.flatMap((p) => p.materials))),
    [products],
  );

  const [filters, setFilters] = useState<ShopFilters>({
    categories: [],
    priceMax: maxPrice,
    materials: [],
    inStockOnly: false,
  });
  const [sort, setSort] = useState<SortOption>("featured");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let result = products.filter((p) => {
      if (filters.categories.length && !filters.categories.includes(p.category)) return false;
      if (p.priceCents > filters.priceMax) return false;
      if (filters.materials.length && !filters.materials.some((m) => p.materials.includes(m))) return false;
      if (filters.inStockOnly && !p.variants.some((v) => v.inStock)) return false;
      if (query.trim() && !p.name.toLowerCase().includes(query.trim().toLowerCase())) return false;
      return true;
    });

    result = [...result].sort((a, b) => {
      switch (sort) {
        case "price-asc":
          return a.priceCents - b.priceCents;
        case "price-desc":
          return b.priceCents - a.priceCents;
        case "newest":
          return (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0);
        case "rating":
          return b.rating - a.rating;
        default:
          return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      }
    });

    return result;
  }, [products, filters, sort, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function updateFilters(next: ShopFilters) {
    setFilters(next);
    setPage(1);
  }

  const filterPanel = (
    <FiltersSidebar
      filters={filters}
      onChange={updateFilters}
      availableMaterials={availableMaterials}
      showCategoryFilter={showCategoryFilter}
      maxPrice={maxPrice}
    />
  );

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
      <aside className="hidden lg:block">{filterPanel}</aside>

      <div>
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-mid" />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search this collection"
              aria-label="Search products"
              className="h-10 w-full border border-border-subtle bg-transparent pl-9 pr-3 text-sm outline-none focus:border-gold"
            />
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="flex h-10 items-center gap-2 border border-border-subtle px-4 text-xs tracking-wide uppercase lg:hidden"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
            </button>
            <SortDropdown value={sort} onChange={setSort} />
          </div>
        </div>

        <p className="mb-6 text-xs text-gray-mid">{filtered.length} products</p>

        {paged.length === 0 ? (
          <p className="py-24 text-center text-sm text-gray-mid">No products match your filters.</p>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {paged.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </div>

      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[95] bg-overlay lg:hidden"
              onClick={() => setMobileFiltersOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 left-0 z-[100] w-[85%] max-w-xs overflow-y-auto bg-background p-6 lg:hidden"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="text-xs font-medium tracking-[0.15em] uppercase">Filters</span>
                <button type="button" aria-label="Close filters" onClick={() => setMobileFiltersOpen(false)}>
                  <X className="h-5 w-5" />
                </button>
              </div>
              {filterPanel}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
