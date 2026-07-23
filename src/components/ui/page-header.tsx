import { Container } from "@/components/ui/container";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="border-b border-border-subtle bg-surface-muted py-14 sm:py-20">
      <Container>
        {eyebrow && <p className="mb-3 text-xs font-medium tracking-[0.25em] text-gold uppercase">{eyebrow}</p>}
        <h1 className="font-display text-3xl sm:text-5xl">{title}</h1>
        {description && <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-mid">{description}</p>}
      </Container>
    </div>
  );
}
