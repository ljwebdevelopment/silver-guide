import { LifestyleImage } from "@/components/ui/lifestyle-image";
import { SectionHeading } from "@/components/ui/section-heading";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { InstagramIcon } from "@/components/ui/social-icons";

const posts = Array.from({ length: 6 }, (_, i) => `insta-${i + 1}`);

export function InstagramGallery() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="@silverguide" title="Worn by the community" align="center" className="mx-auto mb-14" />
        </Reveal>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {posts.map((seed, i) => (
            <Reveal key={seed} delay={i * 0.04}>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-square overflow-hidden"
                aria-label="View on Instagram"
              >
                <LifestyleImage
                  seed={seed}
                  alt="Customer wearing Silver Guide accessories"
                  fill
                  sizes="(max-width: 640px) 50vw, 16vw"
                  className="absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/40 group-hover:opacity-100">
                  <InstagramIcon className="h-6 w-6 text-white" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
