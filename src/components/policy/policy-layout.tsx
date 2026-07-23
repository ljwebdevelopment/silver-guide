import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";

export interface PolicySection {
  heading: string;
  body: string[];
}

export function PolicyLayout({
  eyebrow,
  title,
  updated,
  sections,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  sections: PolicySection[];
}) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} />
      <Container className="max-w-3xl py-16">
        <p className="mb-10 text-xs text-gray-mid">Last updated: {updated}</p>
        <div className="flex flex-col gap-10">
          {sections.map((s) => (
            <div key={s.heading}>
              <h2 className="mb-3 font-display text-xl">{s.heading}</h2>
              <div className="flex flex-col gap-3 text-sm leading-relaxed text-gray-mid">
                {s.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
