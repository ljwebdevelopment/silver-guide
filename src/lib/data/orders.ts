import { Order } from "@/lib/types";

export const mockOrders: Order[] = [
  {
    id: "SG-10482",
    date: "2026-06-28",
    status: "delivered",
    total: 14900,
    trackingNumber: "1Z999AA10123456784",
    items: [{ name: "Meridian Chronograph — Steel", image: "watch-1-a", category: "watches", quantity: 1, priceCents: 14900 }],
  },
  {
    id: "SG-10513",
    date: "2026-07-09",
    status: "shipped",
    total: 11400,
    trackingNumber: "1Z999AA10198765432",
    items: [
      { name: "Bifold Wallet — Cognac Leather", image: "wallet-1-a", category: "wallets", quantity: 1, priceCents: 6900 },
      { name: "Volcanic Stone Beaded Bracelet", image: "brace-2-a", category: "bracelets", quantity: 1, priceCents: 2900 },
    ],
  },
  {
    id: "SG-10559",
    date: "2026-07-18",
    status: "processing",
    total: 8900,
    items: [{ name: "Aviator — Gunmetal Polarized", image: "sun-1-a", category: "sunglasses", quantity: 1, priceCents: 8900 }],
  },
];
