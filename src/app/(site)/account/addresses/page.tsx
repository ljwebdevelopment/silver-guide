"use client";

import { useState } from "react";
import { Star, Trash2 } from "lucide-react";
import { useAddressStore } from "@/lib/store/address-store";
import { AccountGate } from "@/components/account/account-gate";
import { Button } from "@/components/ui/button";

export default function AddressesPage() {
  const addresses = useAddressStore((s) => s.addresses);
  const add = useAddressStore((s) => s.add);
  const remove = useAddressStore((s) => s.remove);
  const setDefault = useAddressStore((s) => s.setDefault);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState({
    fullName: "", line1: "", line2: "", city: "", state: "", postalCode: "", country: "United States", phone: "",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    add(form);
    setForm({ fullName: "", line1: "", line2: "", city: "", state: "", postalCode: "", country: "United States", phone: "" });
    setFormOpen(false);
  }

  return (
    <AccountGate>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-2xl">Saved Addresses</h2>
        <Button variant="outline" size="sm" onClick={() => setFormOpen((v) => !v)}>
          {formOpen ? "Cancel" : "Add Address"}
        </Button>
      </div>

      {formOpen && (
        <form onSubmit={handleSubmit} className="mb-8 grid grid-cols-1 gap-3 border border-border-subtle p-5 sm:grid-cols-2">
          <input required aria-label="Full name" placeholder="Full name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="h-10 border border-border-subtle bg-transparent px-3 text-sm outline-none focus:border-gold sm:col-span-2" />
          <input required aria-label="Address line 1" placeholder="Address line 1" value={form.line1} onChange={(e) => setForm({ ...form, line1: e.target.value })} className="h-10 border border-border-subtle bg-transparent px-3 text-sm outline-none focus:border-gold sm:col-span-2" />
          <input aria-label="Address line 2" placeholder="Address line 2 (optional)" value={form.line2} onChange={(e) => setForm({ ...form, line2: e.target.value })} className="h-10 border border-border-subtle bg-transparent px-3 text-sm outline-none focus:border-gold sm:col-span-2" />
          <input required aria-label="City" placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="h-10 border border-border-subtle bg-transparent px-3 text-sm outline-none focus:border-gold" />
          <input required aria-label="State" placeholder="State" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} className="h-10 border border-border-subtle bg-transparent px-3 text-sm outline-none focus:border-gold" />
          <input required aria-label="ZIP or postal code" placeholder="ZIP / Postal code" value={form.postalCode} onChange={(e) => setForm({ ...form, postalCode: e.target.value })} className="h-10 border border-border-subtle bg-transparent px-3 text-sm outline-none focus:border-gold" />
          <input aria-label="Phone number" placeholder="Phone (optional)" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="h-10 border border-border-subtle bg-transparent px-3 text-sm outline-none focus:border-gold" />
          <Button type="submit" className="sm:col-span-2">Save Address</Button>
        </form>
      )}

      {addresses.length === 0 ? (
        <p className="py-8 text-sm text-gray-mid">No saved addresses yet.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {addresses.map((a) => (
            <div key={a.id} className="border border-border-subtle p-5">
              <div className="mb-2 flex items-start justify-between">
                <p className="text-sm font-medium">{a.fullName}</p>
                {a.isDefault && <span className="text-[10px] tracking-wide text-gold uppercase">Default</span>}
              </div>
              <p className="text-xs leading-relaxed text-gray-mid">
                {a.line1}{a.line2 ? `, ${a.line2}` : ""}<br />
                {a.city}, {a.state} {a.postalCode}<br />
                {a.country}
              </p>
              <div className="mt-4 flex items-center gap-4">
                {!a.isDefault && (
                  <button type="button" onClick={() => setDefault(a.id)} className="flex items-center gap-1 text-xs text-gray-mid hover:text-gold">
                    <Star className="h-3.5 w-3.5" /> Set Default
                  </button>
                )}
                <button type="button" onClick={() => remove(a.id)} className="flex items-center gap-1 text-xs text-gray-mid hover:text-red-500">
                  <Trash2 className="h-3.5 w-3.5" /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AccountGate>
  );
}
