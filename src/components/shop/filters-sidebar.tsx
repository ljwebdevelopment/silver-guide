"use client";

import { categories } from "@/lib/data/categories";
import { CategorySlug } from "@/lib/types";

export interface ShopFilters {
  categories: CategorySlug[];
  priceMax: number;
  materials: string[];
  inStockOnly: boolean;
}

export function FiltersSidebar({
  filters,
  onChange,
  availableMaterials,
  showCategoryFilter,
  maxPrice,
}: {
  filters: ShopFilters;
  onChange: (filters: ShopFilters) => void;
  availableMaterials: string[];
  showCategoryFilter: boolean;
  maxPrice: number;
}) {
  function toggleCategory(slug: CategorySlug) {
    const set = new Set(filters.categories);
    if (set.has(slug)) set.delete(slug);
    else set.add(slug);
    onChange({ ...filters, categories: Array.from(set) });
  }

  function toggleMaterial(material: string) {
    const set = new Set(filters.materials);
    if (set.has(material)) set.delete(material);
    else set.add(material);
    onChange({ ...filters, materials: Array.from(set) });
  }

  return (
    <div className="flex flex-col gap-8">
      {showCategoryFilter && (
        <fieldset>
          <legend className="mb-3 text-xs font-medium tracking-[0.15em] uppercase">Category</legend>
          <div className="flex flex-col gap-2.5">
            {categories.map((c) => (
              <label key={c.slug} className="flex items-center gap-2.5 text-sm text-gray-mid">
                <input
                  type="checkbox"
                  checked={filters.categories.includes(c.slug)}
                  onChange={() => toggleCategory(c.slug)}
                  className="h-4 w-4 accent-[var(--gold)]"
                />
                {c.name}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <fieldset>
        <legend className="mb-3 text-xs font-medium tracking-[0.15em] uppercase">Price</legend>
        <input
          type="range"
          min={0}
          max={maxPrice}
          step={500}
          value={filters.priceMax}
          onChange={(e) => onChange({ ...filters, priceMax: Number(e.target.value) })}
          className="w-full accent-[var(--gold)]"
          aria-label="Maximum price"
        />
        <p className="mt-1 text-xs text-gray-mid">Up to ${(filters.priceMax / 100).toFixed(0)}</p>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-xs font-medium tracking-[0.15em] uppercase">Material</legend>
        <div className="flex flex-col gap-2.5">
          {availableMaterials.slice(0, 8).map((m) => (
            <label key={m} className="flex items-center gap-2.5 text-sm text-gray-mid">
              <input
                type="checkbox"
                checked={filters.materials.includes(m)}
                onChange={() => toggleMaterial(m)}
                className="h-4 w-4 accent-[var(--gold)]"
              />
              {m}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-xs font-medium tracking-[0.15em] uppercase">Availability</legend>
        <label className="flex items-center gap-2.5 text-sm text-gray-mid">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={() => onChange({ ...filters, inStockOnly: !filters.inStockOnly })}
            className="h-4 w-4 accent-[var(--gold)]"
          />
          In stock only
        </label>
      </fieldset>

      <button
        type="button"
        onClick={() =>
          onChange({ categories: [], priceMax: maxPrice, materials: [], inStockOnly: false })
        }
        className="text-left text-xs text-gray-mid underline underline-offset-4 hover:text-foreground"
      >
        Clear all filters
      </button>
    </div>
  );
}
