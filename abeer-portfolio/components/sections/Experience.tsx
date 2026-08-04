"use client";

import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { experience } from "@/data/portfolio";
import { Briefcase, Heart, Award } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Lightbox from "@/components/ui/Lightbox";

export default function Experience() {
  const spineRef = useRef<HTMLDivElement>(null);
  const isSpineInView = useInView(spineRef, { once: true, margin: "-80px" });
  const reduced = useReducedMotion();

  const [lightboxImages, setLightboxImages] = useState<{ src: string; alt: string }[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openCerts = (images: string[], certNames?: string[]) => {
    setLightboxImages(images.map((src, i) => ({ src, alt: certNames?.[i] ?? "Certificate" })));
    setLightboxIndex(0);
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-28 md:py-36 bg-zinc-100/50 dark:bg-zinc-900/30"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <span className="section-label">Experience</span>
          <h2
            id="experience-heading"
            className="font-display font-semibold text-4xl sm:text-5xl tracking-tight text-zinc-900 dark:text-zinc-50 mt-3 mb-16 leading-tight"
          >
            <span className="italic gradient-text">Volunteering.</span>
          </h2>
        </AnimatedSection>

        <div className="relative max-w-2xl" ref={spineRef}>
          {/* Animated timeline spine */}
          <motion.div
            aria-hidden="true"
            initial={reduced ? {} : { scaleY: 0 }}
            animate={isSpineInView || reduced ? { scaleY: 1 } : {}}
            transition={{ duration: reduced ? 0 : 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ transformOrigin: "top" }}
            className="absolute left-[11px] top-3 bottom-3 w-px bg-gradient-to-b from-violet-500/80 via-violet-400/40 dark:via-violet-600/40 to-transparent"
          />

          <ol className="space-y-7" aria-label="Experience timeline">
            {experience.map((item, i) => (
              <AnimatedSection key={item.id} delay={i * 0.12} direction="left">
                <li className="relative flex gap-7">
                  {/* Dot */}
                  <div
                    aria-hidden="true"
                    className="relative flex-shrink-0 w-6 flex flex-col items-center pt-1.5"
                  >
                    <motion.div
                      initial={reduced ? {} : { scale: 0 }}
                      animate={isSpineInView || reduced ? { scale: 1 } : {}}
                      transition={{
                        duration: 0.3,
                        delay: reduced ? 0 : 0.4 + i * 0.15,
                        type: "spring",
                        stiffness: 400,
                        damping: 20,
                      }}
                      className="w-3 h-3 rounded-full bg-violet-600 dark:bg-violet-400 ring-[3px] ring-zinc-100 dark:ring-zinc-950 shadow-sm shadow-violet-500/40"
                    />
                  </div>

                  {/* Card */}
                  <motion.div
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 28 }}
                    className="flex-1 p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 card-accent-border hover:border-violet-200 dark:hover:border-violet-800 hover:shadow-[0_4px_24px_-6px_rgb(124_58_237_/_0.12)] transition-all duration-300"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-2.5">
                      <div>
                        <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 leading-snug mb-0.5">
                          {item.role}
                        </h3>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-sm font-medium text-violet-600 dark:text-violet-400">
                            {item.organization}
                          </span>
                          {item.duration && (
                            <>
                              <span aria-hidden="true" className="w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                              <span className="text-xs text-zinc-400 dark:text-zinc-600">{item.duration}</span>
                            </>
                          )}
                        </div>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide flex-shrink-0 ${
                          item.type === "leadership"
                            ? "bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300"
                            : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-500"
                        }`}
                      >
                        {item.type === "leadership"
                          ? <Briefcase size={10} aria-hidden="true" />
                          : <Heart size={10} aria-hidden="true" />}
                        {item.type === "leadership" ? "Leadership" : "Volunteer"}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-500 leading-[1.75]">
                      {item.description}
                    </p>
                    {item.certificateImages && item.certificateImages.length > 0 && (
                      <button
                        onClick={() => openCerts(item.certificateImages!)}
                        className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-violet-500 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 transition-colors"
                        aria-label={`View certificate for ${item.organization}`}
                      >
                        <Award size={12} aria-hidden="true" />
                        {item.certificateImages.length > 1 ? "View Certificates" : "View Certificate"} →
                      </button>
                    )}
                  </motion.div>
                </li>
              </AnimatedSection>
            ))}
          </ol>
        </div>
      </div>

      <Lightbox
        images={lightboxImages}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={() =>
          setLightboxIndex((i) =>
            i !== null ? (i - 1 + lightboxImages.length) % lightboxImages.length : null
          )
        }
        onNext={() =>
          setLightboxIndex((i) =>
            i !== null ? (i + 1) % lightboxImages.length : null
          )
        }
      />
    </section>
  );
}
