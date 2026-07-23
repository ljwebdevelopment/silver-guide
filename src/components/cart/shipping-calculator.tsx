"use client";

import { useState } from "react";
import { Truck } from "lucide-react";
import { estimateDeliveryWindow } from "@/lib/utils";

const countries = ["United States", "Canada", "United Kingdom", "Australia"];

export function ShippingCalculator() {
  const [country, setCountry] = useState(countries[0]);
  const [zip, setZip] = useState("");
  const [calculated, setCalculated] = useState(false);

  return (
    <div className="border border-border-subtle p-3">
      <div className="mb-2 flex items-center gap-2 text-xs font-medium tracking-wide uppercase text-gray-mid">
        <Truck className="h-3.5 w-3.5" />
        Estimate shipping
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          aria-label="Country"
          className="h-9 flex-1 border border-border-subtle bg-transparent px-2 text-xs outline-none focus:border-gold"
        >
          {countries.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <input
          value={zip}
          onChange={(e) => setZip(e.target.value)}
          placeholder="ZIP / postal code"
          aria-label="ZIP or postal code"
          className="h-9 flex-1 border border-border-subtle bg-transparent px-2 text-xs outline-none focus:border-gold"
        />
        <button
          type="button"
          onClick={() => setCalculated(true)}
          className="h-9 shrink-0 border border-charcoal px-3 text-xs font-medium uppercase tracking-wide hover:bg-charcoal hover:text-background"
        >
          Calculate
        </button>
      </div>
      {calculated && (
        <p className="mt-2 text-xs text-gray-mid">
          Estimated delivery to {country}: <strong className="text-foreground">{estimateDeliveryWindow()}</strong>
        </p>
      )}
    </div>
  );
}
