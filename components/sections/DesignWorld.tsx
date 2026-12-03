"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const ease = [0.25, 0.46, 0.45, 0.94] as const;

export default function DesignWorld() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const reduced = useReducedMotion();

  const anim = (delay: number) => ({
    initial: reduced ? {} : { opacity: 0, y: 24 },
    animate: isInView || reduced ? { opacity: 1, y: 0 } : {},
    transition: { duration: reduced ? 0 : 0.6, delay: reduced ? 0 : delay, ease },
  });

  return (
    <section
      ref={ref}
      aria-labelledby="design-world-heading"
      className="noise-overlay relative overflow-hidden bg-zinc-950 py-32 px-4"
    >
      {/* Ambient orbs */}
      <motion.div
        aria-hidden="true"
        animate={reduced ? {} : { x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-violet-500/10 blur-3xl pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        animate={reduced ? {} : { x: [0, -30, 0], y: [0, 25, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-indigo-600/8 blur-3xl pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        initial={reduced ? {} : { opacity: 0, scale: 0.8 }}
        animate={isInView || reduced ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: reduced ? 0 : 1.4, ease }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <div className="w-[500px] h-[500px] rounded-full bg-violet-500/6 blur-[80px]" />
      </motion.div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.span {...anim(0)} className="section-label inline-flex justify-center">
          Design Portfolio
        </motion.span>

        <motion.h2
          id="design-world-heading"
          initial={reduced ? {} : { opacity: 0, y: 28 }}
          animate={isInView || reduced ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: reduced ? 0 : 0.7, delay: reduced ? 0 : 0.1, ease }}
          className="mt-4 font-display font-bold text-4xl sm:text-5xl lg:text-[3.5rem] text-white leading-[0.95] tracking-tight"
        >
          There&apos;s more
          <br />
          <span className="gradient-text italic">to the story.</span>
        </motion.h2>

        <motion.p {...anim(0.22)} className="mt-6 text-zinc-400 text-base sm:text-lg leading-[1.8] max-w-lg mx-auto">
          Beyond the code lives a design practice - 5+ years of branding,
          social media, event graphics, app UI, and hand-drawn illustration
          for real organisations.
        </motion.p>

        {/* CTA with pulsing glow ring */}
        <motion.div {...anim(0.34)} className="mt-10 flex justify-center">
          <div className="relative inline-block">
            {!reduced && (
              <motion.span
                aria-hidden="true"
                animate={{ scale: [1, 1.25, 1], opacity: [0.4, 0, 0.4] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 blur-md"
              />
            )}
            <Link
              href="/design"
              className="relative group inline-flex items-center gap-3 px-8 py-4 rounded-full
                         bg-gradient-to-r from-violet-600 to-indigo-600
                         hover:from-violet-500 hover:to-indigo-500
                         text-white font-semibold text-base
                         shadow-[0_0_32px_-8px_rgb(124_58_237_/_0.6)]
                         hover:shadow-[0_0_48px_-8px_rgb(124_58_237_/_0.8)]
                         transition-all duration-300"
              aria-label="Enter the design portfolio"
            >
              Enter the Design World
              <motion.span
                animate={reduced ? {} : { x: [0, 3, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="inline-flex"
              >
                <ArrowRight size={18} aria-hidden="true" />
              </motion.span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
