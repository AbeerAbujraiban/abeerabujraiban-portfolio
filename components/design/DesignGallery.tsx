"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Lightbox from "@/components/ui/Lightbox";
import { designCategories, type DesignCategory } from "@/data/designs";

const ease = [0.22, 1, 0.36, 1] as const;
const ROW_HEIGHT = 260;

// ---------------------------------------------------------------------------
// Single category card — title + horizontal scroll strip with 3-D arc effect
// ---------------------------------------------------------------------------
function CategoryCard({
  category,
  cardIndex,
  onOpen,
}: {
  category: DesignCategory;
  cardIndex: number;
  onOpen: (imgIdx: number) => void;
}) {
  const cardRef   = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null); // outer scroll container
  const imgRefs   = useRef<(HTMLDivElement | null)[]>([]);
  const rafId     = useRef<number>(0);

  const inView  = useInView(cardRef, { once: true, margin: "-60px" });
  const reduced = useReducedMotion();

  const [canLeft,  setCanLeft]  = useState(false);
  const [canRight, setCanRight] = useState(false);

  // ── Arrow visibility ────────────────────────────────────────────────────────
  const syncArrows = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  // ── Curved arc — direct DOM writes per rAF ──────────────────────────────────
  const applyCurve = useCallback(() => {
    const container = scrollRef.current;
    if (!container || reduced) return;

    const cw = container.clientWidth;
    const cx = container.getBoundingClientRect().left + cw / 2;

    imgRefs.current.forEach((el) => {
      if (!el) return;
      const r    = el.getBoundingClientRect();
      const imgX = r.left + r.width / 2;
      const t    = Math.max(-2, Math.min(2, (imgX - cx) / (cw * 0.5)));
      const rotY = t * 20;
      const scl  = 1 - Math.abs(t) * 0.1;
      const tz   = -Math.abs(t) * 26;
      el.style.transform =
        `perspective(1000px) rotateY(${rotY}deg) scale(${scl}) translateZ(${tz}px)`;
    });
  }, [reduced]);

  // ── Wire scroll + ResizeObserver ────────────────────────────────────────────
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    syncArrows();
    applyCurve();

    const onScroll = () => {
      syncArrows();
      cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(applyCurve);
    };

    const ro = new ResizeObserver(() => { syncArrows(); applyCurve(); });
    el.addEventListener("scroll", onScroll, { passive: true });
    ro.observe(el);

    return () => {
      el.removeEventListener("scroll", onScroll);
      ro.disconnect();
      cancelAnimationFrame(rafId.current);
    };
  }, [syncArrows, applyCurve]);

  // ── Arrow click ─────────────────────────────────────────────────────────────
  const nudge = useCallback((dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.round(el.clientWidth * 0.7), behavior: "smooth" });
  }, []);

  const arrowBtn =
    "w-8 h-8 rounded-full flex items-center justify-center " +
    "bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 " +
    "text-violet-600 dark:text-violet-400 " +
    "hover:bg-violet-50 dark:hover:bg-zinc-700 hover:border-violet-300 dark:hover:border-violet-600 " +
    "transition-all duration-150 disabled:opacity-0 disabled:pointer-events-none";

  return (
    <motion.div
      ref={cardRef}
      initial={reduced ? {} : { opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      whileHover={reduced ? {} : { y: -4 }}
      transition={{ duration: 0.55, ease }}
      className="card card-hover"
    >
      {/* ── Card header: title + scroll arrows ──────────────────────────── */}
      <div className="px-6 sm:px-8 pt-7 pb-5 flex items-center gap-4">
        <h2
          id={`heading-${category.id}`}
          className="font-display font-semibold italic gradient-text text-2xl sm:text-3xl tracking-tight leading-none"
        >
          {category.title}
        </h2>

        <div className="flex items-center gap-1.5 ml-auto shrink-0">
          <button
            onClick={() => nudge(-1)}
            disabled={!canLeft}
            aria-label={`Scroll ${category.title} left`}
            className={arrowBtn}
          >
            <ChevronLeft size={15} aria-hidden={true} />
          </button>
          <button
            onClick={() => nudge(1)}
            disabled={!canRight}
            aria-label={`Scroll ${category.title} right`}
            className={arrowBtn}
          >
            <ChevronRight size={15} aria-hidden={true} />
          </button>
        </div>
      </div>

      {/* ── Horizontal scroll strip ─────────────────────────────────────── */}
      {/*   Outer div scrolls; inner flex div has padding so first image     */}
      {/*   aligns with the title text above (same left edge).               */}
      <div
        ref={scrollRef}
        className="overflow-x-auto pb-8 hide-scrollbar"
        style={{ scrollSnapType: "x mandatory", scrollPaddingLeft: "1.5rem" }}
      >
        <div className="flex gap-3 px-6 sm:px-8">
          {category.items.map((item, i) => {
            const natW = Math.max(80, Math.round((item.width / item.height) * ROW_HEIGHT));
            return (
              <div
                key={i}
                ref={(el) => { imgRefs.current[i] = el; }}
                style={{
                  width: natW,
                  height: ROW_HEIGHT,
                  scrollSnapAlign: "start",
                  flexShrink: 0,
                  transition: "transform 80ms linear",
                }}
              >
                <button
                  onClick={() => onOpen(i)}
                  aria-label={`View ${item.alt}`}
                  className="block w-full h-full overflow-hidden rounded-xl
                             cursor-zoom-in group
                             focus-visible:outline-none focus-visible:ring-2
                             focus-visible:ring-violet-500 focus-visible:ring-offset-2"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={natW}
                    height={ROW_HEIGHT}
                    className="object-contain w-full h-full
                               transition-transform duration-500 ease-out
                               group-hover:scale-[1.06]"
                    loading="lazy"
                  />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Root — one global lightbox for the entire gallery
// ---------------------------------------------------------------------------
export default function DesignGallery() {
  const [lightbox, setLightbox] = useState<{ catIdx: number; imgIdx: number } | null>(null);

  const activeCat = lightbox !== null ? designCategories[lightbox.catIdx] : null;
  const lbImages  = activeCat
    ? activeCat.items.map((it) => ({ src: it.src, alt: it.alt }))
    : [];
  const lbIdx = lightbox?.imgIdx ?? null;
  const lbLen = lbImages.length;

  const handleClose = useCallback(() => setLightbox(null), []);

  const handlePrev = useCallback(() => {
    setLightbox((prev) => {
      if (!prev || prev.imgIdx === 0) return prev;
      return { ...prev, imgIdx: prev.imgIdx - 1 };
    });
  }, []);

  const handleNext = useCallback(() => {
    setLightbox((prev) => {
      if (!prev || prev.imgIdx >= lbLen - 1) return prev;
      return { ...prev, imgIdx: prev.imgIdx + 1 };
    });
  }, [lbLen]);

  return (
    <div id="gallery" className="bg-zinc-50 dark:bg-zinc-950 py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {designCategories.map((cat, i) => (
          <CategoryCard
            key={cat.id}
            category={cat}
            cardIndex={i}
            onOpen={(imgIdx) => setLightbox({ catIdx: i, imgIdx })}
          />
        ))}
      </div>

      {/* Single global lightbox — never more than one mounted at once */}
      <Lightbox
        images={lbImages}
        index={lbIdx}
        onClose={handleClose}
        onPrev={lbIdx !== null && lbIdx > 0 ? handlePrev : undefined}
        onNext={lbIdx !== null && lbIdx < lbLen - 1 ? handleNext : undefined}
      />
    </div>
  );
}
