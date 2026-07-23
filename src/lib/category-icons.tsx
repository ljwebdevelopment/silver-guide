import {
  Watch,
  WalletCards,
  Glasses,
  CircleDashed,
  Gem,
  Link2,
  Minus,
  Gift,
} from "lucide-react";
import { CategorySlug } from "@/lib/types";

export const categoryIcons: Record<CategorySlug, typeof Watch> = {
  watches: Watch,
  wallets: WalletCards,
  sunglasses: Glasses,
  bracelets: CircleDashed,
  rings: Gem,
  chains: Link2,
  belts: Minus,
  "gift-sets": Gift,
};
