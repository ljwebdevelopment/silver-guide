"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, Heart, User, ShoppingBag, Menu } from "lucide-react";
import { categories } from "@/lib/data/categories";
import { useCartStore } from "@/lib/store/cart-store";
import { useWishlistStore } from "@/lib/store/wishlist-store";
import { useMounted } from "@/lib/use-mounted";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { SearchOverlay } from "@/components/layout/search-overlay";
import { MobileNav } from "@/components/layout/mobile-nav";
import { cn } from "@/lib/utils";

const accessoryCategories = categories.filter(
  (c) => !["watches", "wallets"].includes(c.slug),
);

const primaryLinks = [
  { label: "Shop", href: "/shop" },
  { label: "Watches", href: "/shop/watches" },
  { label: "Wallets", href: "/shop/wallets" },
];

export function Navbar() {
  const mounted = useMounted();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accessoriesOpen, setAccessoriesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const cartCount = useCartStore((s) => s.lines.reduce((sum, l) => sum + l.quantity, 0));
  const wishlistCount = useWishlistStore((s) => s.productIds.length);
  const openCart = useCartStore((s) => s.open);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled ? "glass" : "bg-background",
      )}
    >
      <div className="container-page flex h-18 items-center justify-between py-4">
        <button
          type="button"
          className="flex items-center justify-center xl:hidden"
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
        >
          <Menu className="h-5 w-5" strokeWidth={1.5} />
        </button>

        <Link href="/" className="font-display text-xl tracking-[0.08em] xl:flex-1">
          SILVER&nbsp;GUIDE
        </Link>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary">
          {primaryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium tracking-[0.06em] uppercase text-foreground/80 transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}

          <div
            className="relative"
            onMouseEnter={() => setAccessoriesOpen(true)}
            onMouseLeave={() => setAccessoriesOpen(false)}
          >
            <button
              type="button"
              className="text-[13px] font-medium tracking-[0.06em] uppercase text-foreground/80 transition-colors hover:text-foreground"
              aria-expanded={accessoriesOpen}
            >
              Accessories
            </button>
            {accessoriesOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
                className="glass absolute left-1/2 top-full grid w-56 -translate-x-1/2 grid-cols-1 gap-1 p-3 shadow-xl"
              >
                {accessoryCategories.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/shop/${c.slug}`}
                    className="px-3 py-2 text-[13px] tracking-wide transition-colors hover:bg-charcoal/5 hover:text-gold dark:hover:bg-white/5"
                  >
                    {c.name}
                  </Link>
                ))}
              </motion.div>
            )}
          </div>

          <Link href="/best-sellers" className="text-[13px] font-medium tracking-[0.06em] uppercase text-foreground/80 transition-colors hover:text-foreground">
            Best Sellers
          </Link>
          <Link href="/new-arrivals" className="text-[13px] font-medium tracking-[0.06em] uppercase text-foreground/80 transition-colors hover:text-foreground">
            New Arrivals
          </Link>
          <Link href="/about" className="text-[13px] font-medium tracking-[0.06em] uppercase text-foreground/80 transition-colors hover:text-foreground">
            About
          </Link>
          <Link href="/contact" className="text-[13px] font-medium tracking-[0.06em] uppercase text-foreground/80 transition-colors hover:text-foreground">
            Contact
          </Link>
        </nav>

        <div className="flex flex-1 items-center justify-end gap-1 xl:flex-none">
          <button
            type="button"
            aria-label="Search"
            onClick={() => setSearchOpen(true)}
            className="flex h-9 w-9 items-center justify-center text-foreground/80 transition-colors hover:text-gold"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
          </button>
          <ThemeToggle />
          <Link
            href="/account/wishlist"
            aria-label="Wishlist"
            className="relative flex h-9 w-9 items-center justify-center text-foreground/80 transition-colors hover:text-gold"
          >
            <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
            {mounted && wishlistCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gold-soft text-[9px] font-semibold text-[#0c0c0d]">
                {wishlistCount}
              </span>
            )}
          </Link>
          <Link
            href="/account"
            aria-label="Account"
            className="hidden h-9 w-9 items-center justify-center text-foreground/80 transition-colors hover:text-gold sm:flex"
          >
            <User className="h-[18px] w-[18px]" strokeWidth={1.5} />
          </Link>
          <button
            type="button"
            aria-label="Open cart"
            onClick={openCart}
            className="relative flex h-9 w-9 items-center justify-center text-foreground/80 transition-colors hover:text-gold"
          >
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
            {mounted && cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gold-soft text-[9px] font-semibold text-[#0c0c0d]">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
