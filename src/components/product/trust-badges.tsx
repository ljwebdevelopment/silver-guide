import { ShieldCheck, Undo2, Lock, Award } from "lucide-react";

const badges = [
  { icon: Lock, label: "Secure Checkout" },
  { icon: ShieldCheck, label: "12-Month Warranty" },
  { icon: Undo2, label: "30-Day Returns" },
  { icon: Award, label: "Quality Guaranteed" },
];

export function TrustBadges() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {badges.map((b) => (
        <div key={b.label} className="flex flex-col items-center gap-2 border border-border-subtle px-2 py-4 text-center">
          <b.icon className="h-5 w-5 text-gold" strokeWidth={1.5} />
          <span className="text-[11px] tracking-wide text-gray-mid">{b.label}</span>
        </div>
      ))}
    </div>
  );
}
