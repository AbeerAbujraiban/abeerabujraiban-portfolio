"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { StaggerList, StaggerItem } from "@/components/ui/StaggerList";
import { about, personalInfo } from "@/data/portfolio";
import { MapPin, GraduationCap } from "lucide-react";

const stats = [
  { label: "Graduated",       value: "2026",  icon: GraduationCap, desc: "B.Sc. Software Engineering." },
  { label: "Based In",         value: "Amman", icon: MapPin,        desc: "Jordan" },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <span className="section-label">About</span>
          <h2
            id="about-heading"
            className="font-display font-semibold text-4xl sm:text-5xl tracking-tight text-zinc-900 dark:text-zinc-50 mt-3 mb-16 leading-tight"
          >
            Code meets{" "}
            <span className="italic gradient-text">design.</span>
          </h2>
        </AnimatedSection>

        <div className="grid lg:grid-cols-[1fr_320px] gap-16 items-start">
          {/* Bio */}
          <AnimatedSection delay={0.1}>
            <div className="space-y-5 max-w-xl">
              {about.bio.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-zinc-600 dark:text-zinc-400 leading-[1.85] text-[1.05rem]"
                >
                  {paragraph}
                </p>
              ))}
              <div className="pt-5 mt-2 border-t border-zinc-200 dark:border-zinc-800">
                <p className="text-sm text-zinc-500 dark:text-zinc-500 leading-relaxed">
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                    {personalInfo.university}
                  </span>
                  <br />
                  {personalInfo.degree} · {personalInfo.graduationDate}
                </p>
              </div>
            </div>
          </AnimatedSection>

          {/* Stats grid */}
          <StaggerList className="grid grid-cols-2 gap-3" stagger={0.08}>
            {stats.map(({ label, value, icon: Icon, desc }) => (
              <StaggerItem key={label}>
                <motion.div
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 350, damping: 24 }}
                  className="group p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900
                             hover:border-violet-300 dark:hover:border-violet-700
                             hover:shadow-[0_8px_32px_-8px_rgb(124_58_237_/_0.15)]
                             dark:hover:shadow-[0_8px_32px_-8px_rgb(167_139_250_/_0.12)]
                             cursor-default h-full transition-all duration-300"
                >
                  <div className="w-9 h-9 rounded-xl bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center mb-4 group-hover:bg-violet-200 dark:group-hover:bg-violet-900/50 transition-colors duration-200">
                    <Icon className="text-violet-600 dark:text-violet-400" size={18} aria-hidden="true" />
                  </div>
                  <div className="text-2xl font-bold font-display text-zinc-900 dark:text-zinc-50 mb-0.5 tracking-tight">
                    {value}
                  </div>
                  <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-0.5">{label}</div>
                  <div className="text-xs text-zinc-400 dark:text-zinc-600">{desc}</div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerList>
        </div>
      </div>
    </section>
  );
}
