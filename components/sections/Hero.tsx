"use client";

import { useReducedMotion, motion } from "framer-motion";
import { ArrowDown, Download, Mail, Github, Linkedin, Palette } from "lucide-react";
import Link from "next/link";
import { personalInfo } from "@/data/portfolio";
import { getLenis } from "@/lib/lenis";

/* ── Motion helpers ──────────────────────────────────────────────────── */
const ease = [0.21, 0.47, 0.32, 0.98] as const;

function scrollToSection(href: string) {
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(href, { offset: -64 });
  else document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
}

/* ── Mask reveal — clip-path curtain, no overflow-hidden so glyphs never clip ── */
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
    /*
     * clip-path animates from fully-hidden (top inset covers 110%) to fully-
     * revealed (all four insets are -25%, extending the clip region 25% beyond
     * the element box so italic ascenders/overhangs are never cut off).
     * No overflow-hidden on the wrapper means the font's visual bounds can
     * exceed the line box without any clipping at all.
     */
    <div className={className ?? ""}>
      <motion.div
        initial={reduced ? {} : { clipPath: "inset(110% -25% -25% -25%)" }}
        animate={{ clipPath: "inset(-25% -25% -25% -25%)" }}
        transition={{ duration: reduced ? 0 : 0.78, delay: reduced ? 0 : delay, ease }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ── Fade-up helper ───────────────────────────────────────────────────── */
function FadeUp({
  delay,
  children,
  className,
}: {
  delay: number;
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? {} : { opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : 0.6, delay: reduced ? 0 : delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Component ────────────────────────────────────────────────────────── */
export default function Hero() {
  return (
    <section
      aria-label="Introduction"
      className="noise-overlay relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4"
    >
      {/* Dot grid */}
      <div className="absolute inset-0 dot-grid" aria-hidden="true" />

      {/* Ambient orbs — static when reduced motion is preferred */}
      <div
        aria-hidden="true"
        className="absolute -top-40 -left-52 w-[700px] h-[700px] rounded-full bg-violet-500/8 dark:bg-violet-500/7 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 -right-52 w-[600px] h-[600px] rounded-full bg-indigo-500/8 dark:bg-indigo-500/7 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-4xl w-full mx-auto text-center" style={{ perspective: "800px" }}>

        {/* Status badge */}
        <FadeUp delay={0}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-10 rounded-full text-xs font-semibold tracking-wide border border-violet-200 dark:border-violet-800/60 bg-violet-50 dark:bg-violet-950/40 text-violet-700 dark:text-violet-300">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse" aria-hidden="true" />
            {personalInfo.status}
          </span>
        </FadeUp>

        {/* Accessible heading — visually hidden, screen readers use this */}
        <h1 className="sr-only">{personalInfo.name}</h1>

        {/* Animated name display — aria-hidden, screen readers use h1 above */}
        <div className="mb-6" aria-hidden="true">
          {/* First name */}
          <MaskReveal delay={0.08}>
            <span className="block font-display font-bold tracking-tight leading-[1.1] pb-2 text-6xl sm:text-8xl lg:text-[8.5rem] italic gradient-text">
              {personalInfo.firstName}
            </span>
          </MaskReveal>
          {/* Last name — small top gap ensures the two lines never touch */}
          <MaskReveal delay={0.32}>
            <span className="block font-display font-bold tracking-tight leading-[1.1] text-5xl sm:text-7xl lg:text-[7rem] text-zinc-900 dark:text-zinc-50">
              {personalInfo.lastName}
            </span>
          </MaskReveal>
        </div>

        {/* Role */}
        <FadeUp delay={0.72}>
          <p className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-5">
            <span className="text-sm sm:text-base font-semibold tracking-widest uppercase text-zinc-500 dark:text-zinc-400">
              Software Engineer
            </span>
            <span aria-hidden="true" className="w-1 h-1 rounded-full bg-violet-400 dark:bg-violet-600" />
            <span className="text-sm sm:text-base font-semibold tracking-widest uppercase text-zinc-500 dark:text-zinc-400">
              Designer
            </span>
          </p>
        </FadeUp>

        {/* Tagline */}
        <FadeUp delay={0.82}>
          <p className="text-zinc-500 dark:text-zinc-400 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            {personalInfo.tagline}
            <span className="block mt-1.5 text-sm text-zinc-400 dark:text-zinc-600">
              {personalInfo.location} · {personalInfo.university}
            </span>
          </p>
        </FadeUp>

        {/* CTA buttons */}
        <FadeUp delay={0.92}>
          <div className="flex flex-wrap items-center justify-center gap-3 mb-7">
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              onClick={() => scrollToSection("#projects")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full
                         bg-gradient-to-r from-violet-600 to-indigo-600
                         hover:from-violet-700 hover:to-indigo-700
                         text-white text-sm font-semibold
                         shadow-lg shadow-violet-500/25
                         hover:shadow-xl hover:shadow-violet-500/35
                         transition-shadow duration-200"
            >
              View Projects
            </motion.button>

            <motion.div
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              <Link
                href="/design"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full
                           bg-gradient-to-r from-violet-500 to-indigo-500
                           hover:from-violet-600 hover:to-indigo-600
                           text-white text-sm font-semibold
                           shadow-lg shadow-violet-500/25
                           hover:shadow-xl hover:shadow-violet-500/35
                           transition-shadow duration-200"
              >
                <Palette size={15} aria-hidden="true" />
                Design Portfolio →
              </Link>
            </motion.div>

            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              href={personalInfo.cvUrl}
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full
                         border border-zinc-300 dark:border-zinc-700
                         text-zinc-700 dark:text-zinc-300 text-sm font-semibold
                         hover:border-violet-400 dark:hover:border-violet-500
                         hover:text-violet-600 dark:hover:text-violet-400
                         transition-colors duration-200"
            >
              <Download size={15} aria-hidden="true" />
              Download CV
            </motion.a>

            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              onClick={() => scrollToSection("#contact")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full
                         border border-zinc-300 dark:border-zinc-700
                         text-zinc-700 dark:text-zinc-300 text-sm font-semibold
                         hover:border-violet-400 dark:hover:border-violet-500
                         hover:text-violet-600 dark:hover:text-violet-400
                         transition-colors duration-200"
            >
              <Mail size={15} aria-hidden="true" />
              Contact
            </motion.button>
          </div>
        </FadeUp>

        {/* Social links */}
        <FadeUp delay={1.05}>
          <div className="flex items-center justify-center gap-5" aria-label="Social links">
            {personalInfo.github ? (
              <motion.a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                whileHover={{ y: -2, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="text-zinc-400 dark:text-zinc-600 hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
              >
                <Github size={20} aria-hidden="true" />
              </motion.a>
            ) : (
              <span title="GitHub — coming soon" className="text-zinc-200 dark:text-zinc-800 cursor-default">
                <Github size={20} aria-hidden="true" />
              </span>
            )}
            {personalInfo.linkedin ? (
              <motion.a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                whileHover={{ y: -2, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="text-zinc-400 dark:text-zinc-600 hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
              >
                <Linkedin size={20} aria-hidden="true" />
              </motion.a>
            ) : (
              <span title="LinkedIn — coming soon" className="text-zinc-200 dark:text-zinc-800 cursor-default">
                <Linkedin size={20} aria-hidden="true" />
              </span>
            )}
            <motion.a
              href={`mailto:${personalInfo.email}`}
              aria-label={`Email ${personalInfo.email}`}
              whileHover={{ y: -2, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="text-zinc-400 dark:text-zinc-600 hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
            >
              <Mail size={20} aria-hidden="true" />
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
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-zinc-400 dark:text-zinc-700"
      >
        <span className="text-[9px] font-bold uppercase tracking-[0.25em]">Scroll</span>
        <ArrowDown size={13} />
      </motion.div>
    </section>
  );
}
