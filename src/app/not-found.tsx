import Link from "next/link";

export default function RootNotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-32 text-center">
      <Link href="/" className="font-display text-lg tracking-[0.08em]">SILVER GUIDE</Link>
      <p className="mt-10 text-xs font-medium tracking-[0.25em] text-gold uppercase">404</p>
      <h1 className="mt-3 font-display text-3xl sm:text-4xl">Page not found</h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-mid">
        The page you&rsquo;re looking for doesn&rsquo;t exist or has moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center justify-center bg-charcoal px-6 text-xs font-medium tracking-wide text-background uppercase hover:bg-charcoal-soft"
      >
        Back Home
      </Link>
    </main>
  );
}
