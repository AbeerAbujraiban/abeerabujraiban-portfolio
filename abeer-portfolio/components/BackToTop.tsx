"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { getLenis } from "@/lib/lenis";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setVisible(scrolled > 480);
      setProgress(total > 0 ? scrolled / total : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const r = 16;
  const circ = 2 * Math.PI * r;

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.7 }}
          whileHover={reduced ? {} : { scale: 1.1 }}
          whileTap={reduced ? {} : { scale: 0.9 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          onClick={handleClick}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full
                     bg-white dark:bg-zinc-900
                     border border-zinc-200 dark:border-zinc-700
                     shadow-md shadow-black/8 dark:shadow-black/40
                     flex items-center justify-center
                     text-zinc-600 dark:text-zinc-400
                     hover:text-violet-600 dark:hover:text-violet-400
                     hover:border-violet-300 dark:hover:border-violet-600
                     transition-colors duration-200"
        >
          {/* Scroll progress ring */}
          <svg
            className="absolute inset-0 w-full h-full -rotate-90"
            viewBox="0 0 44 44"
            aria-hidden="true"
          >
            <circle
              cx="22" cy="22" r={r}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-violet-600/20 dark:text-violet-400/20"
            />
            <motion.circle
              cx="22" cy="22" r={r}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="text-violet-600 dark:text-violet-400"
              strokeDasharray={circ}
              strokeDashoffset={circ * (1 - progress)}
              style={{ transition: "stroke-dashoffset 0.1s linear" }}
            />
          </svg>
          <ArrowUp size={14} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
