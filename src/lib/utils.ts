import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(cents: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(cents / 100);
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function estimateDeliveryWindow(
  processingDaysMin = 1,
  processingDaysMax = 3,
  shippingDaysMin = 7,
  shippingDaysMax = 14,
) {
  const now = new Date();
  const earliest = new Date(now);
  earliest.setDate(now.getDate() + processingDaysMin + shippingDaysMin);
  const latest = new Date(now);
  latest.setDate(now.getDate() + processingDaysMax + shippingDaysMax);

  const fmt = (d: Date) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  return `${fmt(earliest)} – ${fmt(latest)}`;
}
