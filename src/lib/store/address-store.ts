"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Address } from "@/lib/types";

interface AddressState {
  addresses: Address[];
  add: (address: Omit<Address, "id">) => void;
  remove: (id: string) => void;
  setDefault: (id: string) => void;
}

export const useAddressStore = create<AddressState>()(
  persist(
    (set, get) => ({
      addresses: [],
      add: (address) => {
        const id = crypto.randomUUID();
        const isFirst = get().addresses.length === 0;
        set({ addresses: [...get().addresses, { ...address, id, isDefault: isFirst || address.isDefault }] });
      },
      remove: (id) => set({ addresses: get().addresses.filter((a) => a.id !== id) }),
      setDefault: (id) =>
        set({ addresses: get().addresses.map((a) => ({ ...a, isDefault: a.id === id })) }),
    }),
    { name: "silverguide-addresses" },
  ),
);
