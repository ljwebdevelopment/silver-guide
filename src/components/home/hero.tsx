"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { LifestyleImage } from "@/components/ui/lifestyle-image";

export function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-black text-white">
      <LifestyleImage
        seed="silverguide-hero"
        alt="A man wearing a minimalist watch and leather bracelet"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 h-full w-full"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />

      <div className="container-page relative z-10 pb-20 pt-40 sm:pb-28">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-5 text-xs font-medium tracking-[0.3em] text-gold-soft uppercase"
        >
          Spring / Summer Collection
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-2xl font-display text-4xl leading-[1.1] text-balance sm:text-6xl"
        >
          Essentials built to outlast the trend.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-5 max-w-md text-[15px] leading-relaxed text-white/80"
        >
          Watches, leather goods, and everyday jewelry designed with restraint
          — for men who&rsquo;d rather be underdressed than overdone.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <LinkButton href="/shop" variant="secondary" size="lg">
            Shop Collection <ArrowRight className="h-4 w-4" />
          </LinkButton>
          <LinkButton href="/best-sellers" variant="outline" size="lg" className="border-white/40 text-white hover:border-white hover:bg-white/10">
            Best Sellers
          </LinkButton>
        </motion.div>
      </div>
    </section>
  );
}
