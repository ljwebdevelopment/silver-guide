"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

const topics = ["Order Status", "Returns & Exchanges", "Product Question", "Wholesale", "Other"];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border border-gold/40 bg-surface-muted p-6">
        <p className="text-sm font-medium">Message sent</p>
        <p className="mt-1 text-sm text-gray-mid">Thanks for reaching out — we typically reply within one business day.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <input required placeholder="Name" aria-label="Name" className="h-11 border border-border-subtle bg-transparent px-3 text-sm outline-none focus:border-gold" />
        <input required type="email" placeholder="Email" aria-label="Email" className="h-11 border border-border-subtle bg-transparent px-3 text-sm outline-none focus:border-gold" />
      </div>
      <select required aria-label="Topic" defaultValue="" className="h-11 border border-border-subtle bg-transparent px-3 text-sm outline-none focus:border-gold">
        <option value="" disabled>Select a topic</option>
        {topics.map((t) => <option key={t} value={t}>{t}</option>)}
      </select>
      <textarea required rows={5} placeholder="How can we help?" aria-label="Message" className="resize-none border border-border-subtle bg-transparent px-3 py-2.5 text-sm outline-none focus:border-gold" />
      <Button type="submit" size="lg">Send Message</Button>
    </form>
  );
}
