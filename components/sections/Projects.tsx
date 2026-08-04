"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { StaggerList, StaggerItem } from "@/components/ui/StaggerList";
import { projects } from "@/data/portfolio";
import { Github, Users, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Lightbox from "@/components/ui/Lightbox";

// Learno carousel shown in the project banner
function LearnoCarousel({ images }: { images: string[] }) {
  const [idx,   setIdx]   = useState(0);           // thumbnail strip index
  const [lbIdx, setLbIdx] = useState<number | null>(null); // lightbox index (independent)

  const prev = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIdx((i) => (i - 1 + images.length) % images.length);
  }, [images.length]);

  const next = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIdx((i) => (i + 1) % images.length);
  }, [images.length]);

  const lightboxImages = images.map((src, i) => ({ src, alt: `Learno screenshot ${i + 1}` }));

  return (
    <>
      <div
        className="relative h-52 overflow-hidden bg-zinc-900 cursor-pointer"
        onClick={() => setLbIdx(idx)}
        role="button"
        aria-label="View Learno screenshots"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={idx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0"
          >
            <Image
              src={images[idx]}
              alt={`Learno screenshot ${idx + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority={idx === 0}
            />
          </motion.div>
        </AnimatePresence>

        {/* Arrows */}
        <button
          onClick={prev}
          aria-label="Previous screenshot"
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-black/50 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/70 transition-colors"
        >
          <ChevronLeft size={15} />
        </button>
        <button
          onClick={next}
          aria-label="Next screenshot"
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-black/50 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/70 transition-colors"
        >
          <ChevronRight size={15} />
        </button>

        {/* Dots */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-10">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={(e) => { e.stopPropagation(); setIdx(i); }}
              aria-label={`Go to screenshot ${i + 1}`}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                i === idx ? "bg-white w-3" : "bg-white/50"
              }`}
            />
          ))}
        </div>

        {/* Count badge */}
        <span className="absolute top-2 right-2 z-10 px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-sm text-white text-[10px] font-semibold">
          {idx + 1} / {images.length}
        </span>
      </div>

      {/* Lightbox with its own independent index — navigating inside stays enlarged */}
      <Lightbox
        images={lightboxImages}
        index={lbIdx}
        onClose={() => setLbIdx(null)}
        onPrev={() => setLbIdx((i) => i !== null ? (i - 1 + images.length) % images.length : null)}
        onNext={() => setLbIdx((i) => i !== null ? (i + 1) % images.length : null)}
      />
    </>
  );
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <span className="section-label">Projects</span>
          <h2
            id="projects-heading"
            className="font-display font-semibold text-4xl sm:text-5xl tracking-tight text-zinc-900 dark:text-zinc-50 mt-3 mb-16 leading-tight"
          >
            Things I&apos;ve{" "}
            <span className="italic gradient-text">built.</span>
          </h2>
        </AnimatedSection>

        <StaggerList className="grid md:grid-cols-2 gap-7" stagger={0.14}>
          {projects.map((project) => (
            <StaggerItem key={project.id}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 28 }}
                className="group flex flex-col h-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden
                           hover:border-violet-300 dark:hover:border-violet-700
                           hover:shadow-[0_16px_48px_-12px_rgb(124_58_237_/_0.18)]
                           dark:hover:shadow-[0_16px_48px_-12px_rgb(167_139_250_/_0.14)]
                           transition-all duration-400"
              >
                {/* Banner */}
                {project.id === "learno" && project.images && project.images.length > 0 ? (
                  <LearnoCarousel images={project.images} />
                ) : project.image ? (
                  <div className="relative h-52 overflow-hidden flex-shrink-0">
                    <Image
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                ) : (
                  <div className="relative h-52 bg-gradient-to-br from-indigo-700 via-blue-600 to-cyan-700 overflow-hidden flex-shrink-0 flex items-end p-6">
                    <motion.div
                      aria-hidden="true"
                      animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
                      transition={{ duration: 12, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
                      className="absolute inset-0 opacity-20"
                      style={{
                        backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
                        backgroundSize: "20px 20px",
                      }}
                    />
                    <span className="relative font-display font-bold text-white text-2xl leading-tight">
                      {project.title}
                    </span>
                  </div>
                )}

                {/* Body */}
                <div className="flex flex-col flex-1 p-6">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="font-display font-semibold text-xl text-zinc-900 dark:text-zinc-50 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors duration-200 leading-snug">
                      {project.title}
                    </h3>
                    {project.team && (
                      <span className="inline-flex items-center gap-1 text-xs text-zinc-400 dark:text-zinc-600 whitespace-nowrap pt-0.5 flex-shrink-0">
                        <Users size={11} aria-hidden="true" />
                        {project.team}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-[1.8] mb-5 flex-1">
                    {project.description}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5" role="list" aria-label="Technologies used">
                    {project.tech.map((tech) => (
                      <motion.span
                        key={tech}
                        role="listitem"
                        whileHover={{ scale: 1.05, y: -1 }}
                        transition={{ type: "spring", stiffness: 400, damping: 20 }}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium
                                   bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400
                                   border border-zinc-200 dark:border-zinc-700
                                   hover:bg-violet-50 dark:hover:bg-violet-950/40
                                   hover:border-violet-200 dark:hover:border-violet-800
                                   hover:text-violet-700 dark:hover:text-violet-300
                                   cursor-default transition-colors duration-150"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 dark:text-zinc-500 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                        aria-label={`View ${project.title} source on GitHub`}
                      >
                        <Github size={15} aria-hidden="true" />
                        Source
                      </a>
                    ) : null}
                  </div>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerList>
      </div>
    </section>
  );
}
