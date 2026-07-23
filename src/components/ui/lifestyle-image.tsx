import { cn } from "@/lib/utils";

interface LifestyleImageProps {
  seed: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  fill?: boolean;
  tone?: "mono" | "warm";
}

function hash(input: string) {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = (h << 5) - h + input.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

const motifs = [
  // soft gold glow, top-left
  "radial-gradient(circle at 20% 20%, rgba(201,167,94,0.22), transparent 55%)",
  // soft gold glow, bottom-right
  "radial-gradient(circle at 80% 85%, rgba(201,167,94,0.20), transparent 55%)",
  // dual glow
  "radial-gradient(circle at 15% 80%, rgba(201,167,94,0.18), transparent 50%), radial-gradient(circle at 85% 15%, rgba(255,255,255,0.06), transparent 45%)",
];

/**
 * Generative editorial backdrop for hero / lifestyle / gallery sections —
 * no network dependency, so it always renders instantly. Swap for real
 * campaign photography by pointing these call sites at actual <Image>
 * elements once product shoots are available; every usage is keyed by
 * `seed`, so replacement is a one-line change per spot.
 */
export function LifestyleImage({ seed, alt, className, fill, tone = "mono" }: LifestyleImageProps) {
  const h = hash(seed);
  const motif = motifs[h % motifs.length];
  const angle = 100 + (h % 60);

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "relative overflow-hidden bg-[#101012]",
        tone === "warm" && "bg-[#141210]",
        fill && "absolute inset-0 h-full w-full",
        className,
      )}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(${angle}deg, #17171a 0%, #0c0c0d 55%, #050506 100%), ${motif}`,
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(115deg, white 0px, white 1px, transparent 1px, transparent 3px)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />
    </div>
  );
}
