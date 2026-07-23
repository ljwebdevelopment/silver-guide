import { CreditCard } from "lucide-react";

const methods = ["Apple Pay", "Google Pay", "PayPal", "Visa", "Mastercard", "Amex"];

export function PaymentIcons() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {methods.map((m) => (
        <span
          key={m}
          className="flex items-center gap-1.5 border border-border-subtle px-2.5 py-1.5 text-[10px] tracking-wide text-gray-mid uppercase"
        >
          {m === "Visa" && <CreditCard className="h-3 w-3" />}
          {m}
        </span>
      ))}
    </div>
  );
}
