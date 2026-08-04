"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useDesignTheme } from "@/components/design/DesignThemeContext";

export default function DesignNav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { isDark, toggle, mounted } = useDesignTheme();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      role="banner"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-zinc-50/90 dark:bg-zinc-950/90 backdrop-blur-xl border-b border-zinc-200/80 dark:border-zinc-800/80 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Back link */}
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 text-sm font-medium transition-colors"
            aria-label="Back to main portfolio"
          >
            <ArrowLeft
              size={16}
              aria-hidden="true"
              className="group-hover:-translate-x-1 transition-transform duration-200"
            />
            Back to Portfolio
          </Link>

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-display font-bold text-zinc-900 dark:text-zinc-50 text-lg tracking-tight"
          >
            <span className="gradient-text italic">Abeer</span>
            <span className="text-zinc-400 dark:text-zinc-500 font-normal text-sm ml-2">Studio</span>
          </motion.div>

          {/* Right: nav link + theme toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#gallery"
              className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 text-sm font-medium transition-colors duration-200"
            >
              Gallery
            </a>

            <button
              onClick={toggle}
              aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
              className="w-9 h-9 flex items-center justify-center rounded-lg
                         text-zinc-500 dark:text-zinc-400
                         hover:text-zinc-900 dark:hover:text-zinc-50
                         hover:bg-zinc-100 dark:hover:bg-zinc-900
                         transition-all"
            >
              {mounted ? (
                isDark
                  ? <Sun  size={17} aria-hidden="true" />
                  : <Moon size={17} aria-hidden="true" />
              ) : (
                <span className="w-4 h-4 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
