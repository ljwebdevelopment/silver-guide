"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface RecentlyViewedState {
  slugs: string[];
  add: (slug: string) => void;
}

const MAX_ITEMS = 8;

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set, get) => ({
      slugs: [],
      add: (slug) => {
        const filtered = get().slugs.filter((s) => s !== slug);
        set({ slugs: [slug, ...filtered].slice(0, MAX_ITEMS) });
      },
    }),
    { name: "silverguide-recently-viewed" },
  ),
);
