"use client";

import { useEffect, useCallback, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface LightboxProps {
  images: { src: string; alt: string }[];
  index: number | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export default function Lightbox({ images, index, onClose, onPrev, onNext }: LightboxProps) {
  const isOpen = index !== null;
  const current = index !== null ? images[index] : null;
  const hasMultiple = images.length > 1;
  const reduced = useReducedMotion();

  // Swipe state
  const touchStartX = useRef<number | null>(null);
  const [direction, setDirection] = useState(0); // -1 prev, 1 next

  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && onPrev) { setDirection(-1); onPrev(); }
      if (e.key === "ArrowRight" && onNext) { setDirection(1); onNext(); }
    },
    [onClose, onPrev, onNext]
  );

  useEffect(() => {
    if (!isOpen) return;
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKey]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0 && onNext) { setDirection(1); onNext(); }
    if (delta > 0 && onPrev) { setDirection(-1); onPrev(); }
  };

  const variants = {
    enter: (d: number) => ({
      opacity: reduced ? 0 : 0,
      x: reduced ? 0 : d * 60,
      scale: reduced ? 1 : 0.96,
    }),
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (d: number) => ({
      opacity: 0,
      x: reduced ? 0 : d * -60,
      scale: reduced ? 1 : 0.96,
    }),
  };

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 backdrop-blur-md p-4"
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          {/* Image */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: reduced ? 0.01 : 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={current.src}
                alt={current.alt}
                width={0}
                height={0}
                sizes="(max-width: 768px) 100vw, 80vw"
                style={{ width: "100%", height: "auto", maxHeight: "88vh", objectFit: "contain" }}
                className="rounded-xl shadow-2xl select-none"
                priority
                draggable={false}
              />
            </motion.div>
          </AnimatePresence>

          {/* Close */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.18 }}
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-zinc-900/75 hover:bg-zinc-800/90 text-white ring-1 ring-white/20 transition-colors"
          >
            <X size={18} aria-hidden="true" />
          </motion.button>

          {/* Prev */}
          {hasMultiple && onPrev && (
            <motion.button
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.12, duration: 0.18 }}
              onClick={(e) => { e.stopPropagation(); setDirection(-1); onPrev(); }}
              aria-label="Previous image"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-zinc-900/75 hover:bg-zinc-800/90 text-white ring-1 ring-white/20 transition-colors"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </motion.button>
          )}

          {/* Next */}
          {hasMultiple && onNext && (
            <motion.button
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.12, duration: 0.18 }}
              onClick={(e) => { e.stopPropagation(); setDirection(1); onNext(); }}
              aria-label="Next image"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-zinc-900/75 hover:bg-zinc-800/90 text-white ring-1 ring-white/20 transition-colors"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </motion.button>
          )}

          {/* Counter */}
          {hasMultiple && index !== null && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
              {images.map((_, i) => (
                <span
                  key={i}
                  className={`inline-block rounded-full transition-all duration-200 ${
                    i === index
                      ? "w-4 h-1.5 bg-white"
                      : "w-1.5 h-1.5 bg-white/30"
                  }`}
                />
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
