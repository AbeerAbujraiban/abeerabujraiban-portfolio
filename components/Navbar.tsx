"use client";

import { useState, useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, Menu, X, Palette } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { navLinks, personalInfo } from "@/data/portfolio";
import { getLenis } from "@/lib/lenis";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const sectionIds = navLinks.map((l) => l.href.slice(1));

  // Scroll listener: nav glass effect + scroll-spy
  useEffect(() => {
    setMounted(true);

    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Scroll-spy: find which section's top is above the current scroll + 96px offset
      const scrollY = window.scrollY + 96;
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) current = `#${id}`;
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setIsMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Close mobile menu on Escape key
  const menuRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setIsMenuOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  const scrollTo = (href: string) => {
    setIsMenuOpen(false);
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(href, { offset: -64 });
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    setIsMenuOpen(false);
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header
        role="banner"
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-zinc-50/80 dark:bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-200/80 dark:border-zinc-800/80 shadow-sm shadow-black/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="flex items-center gap-2.5 group rounded-lg focus-visible:ring-2"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-sm group-hover:shadow-violet-500/40 transition-shadow duration-300">
                <span className="text-white text-xs font-bold tracking-tight select-none">A</span>
              </div>
              <span className="font-semibold text-zinc-900 dark:text-zinc-50 text-sm hidden sm:block">
                {personalInfo.firstName} {personalInfo.lastName}
              </span>
            </button>

            {/* Desktop nav */}
            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-0.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <button
                    key={link.href}
                    onClick={() => scrollTo(link.href)}
                    className={`relative px-3 py-2 text-sm rounded-lg transition-colors duration-200 font-medium
                      ${isActive
                        ? "text-zinc-900 dark:text-zinc-50"
                        : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                      }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-lg bg-zinc-100 dark:bg-zinc-900 -z-10"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    )}
                  </button>
                );
              })}
              <Link
                href="/design"
                className="ml-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold
                           bg-gradient-to-r from-violet-600 to-indigo-600 text-white
                           hover:from-violet-700 hover:to-indigo-700
                           shadow-sm hover:shadow-violet-500/30 transition-all duration-200"
                aria-label="Go to Design Portfolio"
              >
                <Palette size={12} aria-hidden="true" />
                Design
              </Link>
            </nav>

            {/* Right controls */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                className="w-9 h-9 flex items-center justify-center rounded-lg
                           text-zinc-500 dark:text-zinc-400
                           hover:text-zinc-900 dark:hover:text-zinc-50
                           hover:bg-zinc-100 dark:hover:bg-zinc-900
                           transition-all"
              >
                {mounted ? (
                  theme === "dark"
                    ? <Sun size={17} aria-hidden="true" />
                    : <Moon size={17} aria-hidden="true" />
                ) : (
                  <span className="w-4 h-4 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                )}
              </button>

              <button
                onClick={() => setIsMenuOpen((v) => !v)}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg
                           text-zinc-500 dark:text-zinc-400
                           hover:text-zinc-900 dark:hover:text-zinc-50
                           hover:bg-zinc-100 dark:hover:bg-zinc-900
                           transition-all"
              >
                {isMenuOpen
                  ? <X size={17} aria-hidden="true" />
                  : <Menu size={17} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 top-16 z-40 bg-black/10 dark:bg-black/40 backdrop-blur-sm md:hidden"
              aria-hidden="true"
            />

            {/* Panel */}
            <motion.nav
              id="mobile-menu"
              ref={menuRef}
              role="navigation"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="fixed top-16 inset-x-0 z-50 bg-zinc-50/98 dark:bg-zinc-950/98 backdrop-blur-xl border-b border-zinc-200 dark:border-zinc-800 md:hidden"
            >
              <motion.ul
                role="list"
                initial="hidden"
                animate="show"
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.05, delayChildren: 0.04 } },
                }}
                className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-0.5"
              >
                {navLinks.map((link) => (
                  <motion.li
                    key={link.href}
                    variants={{
                      hidden: { opacity: 0, x: -10 },
                      show: { opacity: 1, x: 0, transition: { duration: 0.2 } },
                    }}
                  >
                    <button
                      onClick={() => scrollTo(link.href)}
                      className={`w-full text-left px-4 py-3 text-sm rounded-xl transition-colors font-medium
                        ${activeSection === link.href
                          ? "bg-violet-50 dark:bg-violet-950/40 text-violet-700 dark:text-violet-300"
                          : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-50"
                        }`}
                    >
                      {link.label}
                    </button>
                  </motion.li>
                ))}
                <motion.li
                    variants={{
                      hidden: { opacity: 0, x: -10 },
                      show: { opacity: 1, x: 0, transition: { duration: 0.2 } },
                    }}
                  >
                    <Link
                      href="/design"
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full flex items-center gap-2 px-4 py-3 text-sm rounded-xl font-medium
                        bg-gradient-to-r from-violet-500/10 to-indigo-500/10 text-violet-600 dark:text-violet-400
                        hover:from-violet-500/20 hover:to-indigo-500/20 transition-colors"
                    >
                      <Palette size={14} aria-hidden="true" />
                      Design Portfolio →
                    </Link>
                  </motion.li>
              </motion.ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
