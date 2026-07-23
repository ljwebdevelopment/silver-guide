import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, align = "left", className }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className="mb-3 text-xs font-medium tracking-[0.25em] text-gold uppercase">{eyebrow}</p>
      )}
      <h2 className="font-display text-3xl leading-tight text-balance sm:text-4xl">{title}</h2>
      {description && (
        <p className="mt-4 text-[15px] leading-relaxed text-gray-mid">{description}</p>
      )}
    </div>
  );
}
