"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronDown } from "lucide-react";
import { categories } from "@/lib/data/categories";
import { cn } from "@/lib/utils";

const links = [
  { label: "Shop All", href: "/shop" },
  { label: "Best Sellers", href: "/best-sellers" },
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [categoriesOpen, setCategoriesOpen] = useState(true);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-overlay xl:hidden"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 left-0 z-[90] w-[86%] max-w-sm overflow-y-auto bg-background xl:hidden"
          >
            <div className="flex items-center justify-between border-b border-border-subtle p-5">
              <span className="font-display text-lg tracking-[0.08em]">SILVER GUIDE</span>
              <button type="button" aria-label="Close menu" onClick={onClose}>
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-col p-5" aria-label="Mobile">
              <button
                type="button"
                onClick={() => setCategoriesOpen((v) => !v)}
                className="flex items-center justify-between py-3 text-sm font-medium tracking-wide uppercase"
              >
                Categories
                <ChevronDown className={cn("h-4 w-4 transition-transform", categoriesOpen && "rotate-180")} />
              </button>
              {categoriesOpen && (
                <div className="mb-2 flex flex-col border-l border-border-subtle pl-4">
                  {categories.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/shop/${c.slug}`}
                      onClick={onClose}
                      className="py-2.5 text-sm text-gray-mid transition-colors hover:text-gold"
                    >
                      {c.name}
                    </Link>
                  ))}
                </div>
              )}

              <div className="mt-2 flex flex-col border-t border-border-subtle pt-2">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className="py-3 text-sm font-medium tracking-wide uppercase"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link href="/account" onClick={onClose} className="py-3 text-sm font-medium tracking-wide uppercase">
                  Account
                </Link>
              </div>
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
