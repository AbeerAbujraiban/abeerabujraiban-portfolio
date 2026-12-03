"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Palette, ArrowDown } from "lucide-react";

const ease = [0.21, 0.47, 0.32, 0.98] as const;

function MaskReveal({
  children,
  delay,
  className,
}: {
  children: React.ReactNode;
  delay: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <div className={className ?? ""}>
      <motion.div
        initial={reduced ? {} : { clipPath: "inset(110% -25% -25% -25%)" }}
        animate={{ clipPath: "inset(-25% -25% -25% -25%)" }}
        transition={{ duration: reduced ? 0 : 0.75, delay: reduced ? 0 : delay, ease }}
      >
        {children}
      </motion.div>
    </div>
  );
}

function FadeUp({ delay, children, className }: { delay: number; children: React.ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? {} : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : 0.6, delay: reduced ? 0 : delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function DesignHero() {
  const reduced = useReducedMotion();

  return (
    <section
      aria-label="Design portfolio introduction"
      className="noise-overlay relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 bg-zinc-50 dark:bg-zinc-950"
    >
      {/* Dot grid */}
      <div className="absolute inset-0 dot-grid" aria-hidden="true" />

      {/* Animated orbs - violet/indigo palette */}
      <motion.div
        aria-hidden="true"
        animate={reduced ? {} : { x: [0, 50, 0], y: [0, -30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-20 left-1/4 w-[700px] h-[700px] rounded-full bg-violet-500/10 blur-3xl pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        animate={reduced ? {} : { x: [0, -40, 0], y: [0, 30, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-20 right-1/4 w-[600px] h-[600px] rounded-full bg-indigo-500/8 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-5xl w-full mx-auto text-center">

        {/* Badge */}
        <FadeUp delay={0}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-12 rounded-full text-xs font-semibold tracking-wide border border-violet-200/60 dark:border-violet-800/50 bg-violet-50/60 dark:bg-violet-950/30 text-violet-600 dark:text-violet-400">
            <Palette size={12} aria-hidden="true" />
            Design Portfolio
          </span>
        </FadeUp>

        {/* Headline */}
        <h1 className="sr-only">Abeer Abujraiban - Creative Design Portfolio</h1>
        <div className="mb-8" aria-hidden="true">
          <MaskReveal delay={0.1}>
            <span className="block font-display font-bold tracking-tight text-5xl sm:text-7xl lg:text-[7.5rem] leading-[1.05] gradient-text italic">
              Creative
            </span>
          </MaskReveal>
          <MaskReveal delay={0.22}>
            <span className="block font-display font-bold tracking-tight text-4xl sm:text-6xl lg:text-[6.5rem] leading-[1.0] text-zinc-900 dark:text-zinc-50">
              Works
            </span>
          </MaskReveal>
        </div>

        {/* Descriptor */}
        <FadeUp delay={0.52}>
          <p className="text-zinc-500 dark:text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto mb-12 leading-[1.85]">
            A collection of graphic design, branding, UI/UX, and illustration work - 
            built for real teams, events, and products over 5+ years.
          </p>
        </FadeUp>

        {/* CTA */}
        <FadeUp delay={0.68}>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <motion.a
              href="#gallery"
              whileHover={reduced ? {} : { scale: 1.04, y: -2 }}
              whileTap={reduced ? {} : { scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full
                         bg-gradient-to-r from-violet-600 to-indigo-600
                         hover:from-violet-700 hover:to-indigo-700
                         text-white text-sm font-semibold
                         shadow-[0_0_32px_-8px_rgb(124_58_237_/_0.5)]
                         hover:shadow-[0_0_48px_-8px_rgb(124_58_237_/_0.7)]
                         transition-shadow duration-200"
            >
              Explore Gallery
            </motion.a>
          </div>
        </FadeUp>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-zinc-400 dark:text-zinc-600"
      >
        <span className="text-[9px] font-bold uppercase tracking-[0.25em]">Scroll</span>
        <motion.div
          animate={reduced ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={13} />
        </motion.div>
      </motion.div>
    </section>
  );
}
