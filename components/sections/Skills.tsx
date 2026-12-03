"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { StaggerList, StaggerItem } from "@/components/ui/StaggerList";
import { skills } from "@/data/portfolio";

const categories = [
  {
    title: "Programming Languages",
    items: skills.languages,
    wrapClass: "border-violet-200/80 dark:border-violet-900/40 bg-gradient-to-br from-violet-50 to-white dark:from-violet-950/20 dark:to-zinc-900",
    labelClass: "text-violet-700 dark:text-violet-400",
    pillClass: "bg-violet-100 dark:bg-violet-900/40 text-violet-800 dark:text-violet-300 border border-violet-200 dark:border-violet-800/60 hover:bg-violet-200 dark:hover:bg-violet-800/50",
  },
  {
    title: "Web Technologies",
    items: skills.web,
    wrapClass: "border-indigo-200/80 dark:border-indigo-900/40 bg-gradient-to-br from-indigo-50 to-white dark:from-indigo-950/20 dark:to-zinc-900",
    labelClass: "text-indigo-700 dark:text-indigo-400",
    pillClass: "bg-indigo-100 dark:bg-indigo-900/40 text-indigo-800 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/60 hover:bg-indigo-200 dark:hover:bg-indigo-800/50",
  },
  {
    title: "Frameworks & Libraries",
    items: skills.frameworks,
    wrapClass: "border-blue-200/80 dark:border-blue-900/40 bg-gradient-to-br from-blue-50 to-white dark:from-blue-950/20 dark:to-zinc-900",
    labelClass: "text-blue-700 dark:text-blue-400",
    pillClass: "bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800/60 hover:bg-blue-200 dark:hover:bg-blue-800/50",
  },
  {
    title: "UI/UX & Design Tools",
    items: skills.design,
    wrapClass: "border-purple-200/80 dark:border-purple-900/40 bg-gradient-to-br from-purple-50 to-white dark:from-purple-950/20 dark:to-zinc-900",
    labelClass: "text-purple-700 dark:text-purple-400",
    pillClass: "bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-300 border border-purple-200 dark:border-purple-800/60 hover:bg-purple-200 dark:hover:bg-purple-800/50",
  },
  {
    title: "Core Competencies",
    items: skills.concepts,
    wrapClass: "border-fuchsia-200/80 dark:border-fuchsia-900/40 bg-gradient-to-br from-fuchsia-50 to-white dark:from-fuchsia-950/20 dark:to-zinc-900",
    labelClass: "text-fuchsia-700 dark:text-fuchsia-400",
    pillClass: "bg-fuchsia-100 dark:bg-fuchsia-900/40 text-fuchsia-800 dark:text-fuchsia-300 border border-fuchsia-200 dark:border-fuchsia-800/60 hover:bg-fuchsia-200 dark:hover:bg-fuchsia-800/50",
  },
  {
    title: "Software Testing & QA",
    items: skills.qa,
    wrapClass: "border-teal-200/80 dark:border-teal-900/40 bg-gradient-to-br from-teal-50 to-white dark:from-teal-950/20 dark:to-zinc-900",
    labelClass: "text-teal-700 dark:text-teal-400",
    pillClass: "bg-teal-100 dark:bg-teal-900/40 text-teal-800 dark:text-teal-300 border border-teal-200 dark:border-teal-800/60 hover:bg-teal-200 dark:hover:bg-teal-800/50",
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-28 md:py-36 bg-zinc-100/50 dark:bg-zinc-900/30"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <span className="section-label">Skills</span>
          <h2
            id="skills-heading"
            className="font-display font-semibold text-4xl sm:text-5xl tracking-tight text-zinc-900 dark:text-zinc-50 mt-3 mb-16 leading-tight"
          >
            Tools &amp;{" "}
            <span className="italic gradient-text">technologies.</span>
          </h2>
        </AnimatedSection>

        <StaggerList className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5" stagger={0.1}>
          {categories.map(({ title, items, wrapClass, labelClass, pillClass }) => (
            <StaggerItem key={title}>
              <motion.div
                whileHover={{ y: -5, scale: 1.015 }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                className={`h-full p-6 rounded-2xl border ${wrapClass}
                            hover:shadow-[0_8px_32px_-8px_rgb(124_58_237_/_0.12)]
                            dark:hover:shadow-[0_8px_32px_-8px_rgb(167_139_250_/_0.1)]
                            transition-shadow duration-300`}
              >
                <h3 className={`text-[10px] font-bold uppercase tracking-[0.18em] ${labelClass} mb-4`}>
                  {title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <motion.span
                      key={item}
                      whileHover={{ scale: 1.08, y: -1 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium cursor-default transition-colors duration-150 ${pillClass}`}
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerList>
      </div>
    </section>
  );
}
