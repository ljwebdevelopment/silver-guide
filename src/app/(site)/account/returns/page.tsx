"use client";

import { useState } from "react";
import { mockOrders } from "@/lib/data/orders";
import { AccountGate } from "@/components/account/account-gate";
import { Button } from "@/components/ui/button";

const reasons = [
  "Doesn't fit / wrong size",
  "Not as described",
  "Arrived damaged",
  "Changed my mind",
  "Ordered by mistake",
  "Other",
];

export default function ReturnsPage() {
  const [orderId, setOrderId] = useState(mockOrders[0]?.id ?? "");
  const [reason, setReason] = useState(reasons[0]);
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <AccountGate>
      <h2 className="mb-2 font-display text-2xl">Returns</h2>
      <p className="mb-6 text-sm text-gray-mid">
        Eligible within 30 days of delivery. Items must be unworn and in original packaging.
      </p>

      {submitted ? (
        <div className="border border-gold/40 bg-surface-muted p-6">
          <p className="text-sm font-medium">Return request submitted</p>
          <p className="mt-1 text-sm text-gray-mid">
            We&rsquo;ve received your request for order {orderId}. A prepaid return label will be emailed to you within 24 hours.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-4">
          <div>
            <label htmlFor="order" className="mb-1.5 block text-xs font-medium tracking-wide uppercase text-gray-mid">Order</label>
            <select id="order" value={orderId} onChange={(e) => setOrderId(e.target.value)} className="h-11 w-full border border-border-subtle bg-transparent px-3 text-sm outline-none focus:border-gold">
              {mockOrders.map((o) => (
                <option key={o.id} value={o.id}>{o.id} — {new Date(o.date).toLocaleDateString()}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="reason" className="mb-1.5 block text-xs font-medium tracking-wide uppercase text-gray-mid">Reason</label>
            <select id="reason" value={reason} onChange={(e) => setReason(e.target.value)} className="h-11 w-full border border-border-subtle bg-transparent px-3 text-sm outline-none focus:border-gold">
              {reasons.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="notes" className="mb-1.5 block text-xs font-medium tracking-wide uppercase text-gray-mid">Additional notes (optional)</label>
            <textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} rows={4} className="w-full resize-none border border-border-subtle bg-transparent px-3 py-2 text-sm outline-none focus:border-gold" />
          </div>
          <Button type="submit">Submit Return Request</Button>
        </form>
      )}
    </AccountGate>
  );
}
