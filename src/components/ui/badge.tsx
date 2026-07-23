import { cn } from "@/lib/utils";

export function Badge({
  children,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  variant?: "default" | "gold" | "outline";
  className?: string;
}) {
  const variants = {
    default: "bg-charcoal text-background dark:bg-white/10 dark:text-foreground",
    gold: "bg-gold-soft text-[#0c0c0d]",
    outline: "border border-current text-foreground",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 text-[10px] font-medium tracking-[0.15em] uppercase",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
