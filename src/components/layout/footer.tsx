import Link from "next/link";
import { InstagramIcon, FacebookIcon, YoutubeIcon } from "@/components/ui/social-icons";
import { categories } from "@/lib/data/categories";
import { NewsletterForm } from "@/components/home/newsletter";

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-surface">
      <div className="container-page grid grid-cols-2 gap-10 py-16 md:grid-cols-4 lg:grid-cols-6">
        <div className="col-span-2 lg:col-span-2">
          <Link href="/" className="font-display text-xl tracking-[0.08em]">
            SILVER&nbsp;GUIDE
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-gray-mid">
            Classic, luxury-inspired accessories for the modern man. Built for
            everyday wear, priced for everyday people.
          </p>
          <div className="mt-6 flex items-center gap-4">
            <a href="#" aria-label="Instagram" className="text-gray-mid hover:text-gold">
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a href="#" aria-label="Facebook" className="text-gray-mid hover:text-gold">
              <FacebookIcon className="h-5 w-5" />
            </a>
            <a href="#" aria-label="YouTube" className="text-gray-mid hover:text-gold">
              <YoutubeIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-medium tracking-[0.15em] uppercase">Shop</h3>
          <ul className="space-y-2.5 text-sm text-gray-mid">
            {categories.slice(0, 5).map((c) => (
              <li key={c.slug}>
                <Link href={`/shop/${c.slug}`} className="hover:text-gold">{c.name}</Link>
              </li>
            ))}
            <li><Link href="/shop" className="hover:text-gold">All Products</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-medium tracking-[0.15em] uppercase">Company</h3>
          <ul className="space-y-2.5 text-sm text-gray-mid">
            <li><Link href="/about" className="hover:text-gold">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-gold">Contact</Link></li>
            <li><Link href="/faq" className="hover:text-gold">FAQ</Link></li>
            <li><Link href="/best-sellers" className="hover:text-gold">Best Sellers</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-medium tracking-[0.15em] uppercase">Support</h3>
          <ul className="space-y-2.5 text-sm text-gray-mid">
            <li><Link href="/account/tracking" className="hover:text-gold">Track Order</Link></li>
            <li><Link href="/policies/shipping" className="hover:text-gold">Shipping Policy</Link></li>
            <li><Link href="/policies/refunds" className="hover:text-gold">Refund Policy</Link></li>
            <li><Link href="/policies/privacy" className="hover:text-gold">Privacy Policy</Link></li>
            <li><Link href="/policies/terms" className="hover:text-gold">Terms of Service</Link></li>
          </ul>
        </div>

        <div className="col-span-2 md:col-span-4 lg:col-span-1">
          <h3 className="mb-4 text-xs font-medium tracking-[0.15em] uppercase">Stay in the loop</h3>
          <p className="mb-4 text-sm text-gray-mid">10% off your first order.</p>
          <NewsletterForm compact />
        </div>
      </div>

      <div className="border-t border-border-subtle">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-gray-mid sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Silver Guide. All rights reserved.</p>
          <p>Secure checkout — Visa, Mastercard, Amex, Apple Pay, Google Pay, PayPal</p>
        </div>
      </div>
    </footer>
  );
}
