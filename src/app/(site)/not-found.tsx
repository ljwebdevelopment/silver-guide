import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-32 text-center">
      <p className="text-xs font-medium tracking-[0.25em] text-gold uppercase">404</p>
      <h1 className="mt-3 font-display text-3xl sm:text-4xl">Page not found</h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-mid">
        The page you&rsquo;re looking for doesn&rsquo;t exist or has moved.
        Let&rsquo;s get you back to something worth wearing.
      </p>
      <div className="mt-8 flex gap-4">
        <LinkButton href="/shop">Shop All</LinkButton>
        <LinkButton href="/" variant="outline">Back Home</LinkButton>
      </div>
    </Container>
  );
}
