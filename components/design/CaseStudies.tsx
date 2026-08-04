"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FileText, ChevronDown, ChevronUp } from "lucide-react";
import { caseStudies } from "@/data/designs";

export default function CaseStudies() {
  const [openId, setOpenId] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const toggle = (id: string) =>
    setOpenId((prev) => (prev === id ? null : id));

  return (
    <section
      ref={ref}
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="py-24 px-4 bg-zinc-950"
    >
      <div className="max-w-5xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="section-label">UI/UX</span>
          <h2
            id="case-studies-heading"
            className="mt-4 font-display font-bold text-4xl sm:text-5xl text-white tracking-tight"
          >
            Case <span className="gradient-text italic">Studies</span>
          </h2>
          <p className="mt-4 text-zinc-400 max-w-xl">
            Wireframes and interactive prototypes for real project briefs. Click any
            study to expand the in-page PDF viewer.
          </p>
        </motion.div>

        <div className="space-y-4">
          {caseStudies.map((study, i) => {
            const isOpen = openId === study.id;
            return (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="rounded-2xl border border-zinc-800 overflow-hidden bg-zinc-900/50"
              >
                {/* Accordion header */}
                <button
                  onClick={() => toggle(study.id)}
                  aria-expanded={isOpen}
                  aria-controls={`cs-panel-${study.id}`}
                  className="w-full flex items-start gap-4 p-5 text-left hover:bg-zinc-800/50 transition-colors focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  <div className="w-10 h-10 rounded-xl bg-violet-950/60 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <FileText size={18} className="text-violet-400" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-zinc-100 text-base leading-snug">{study.title}</p>
                    <p className="text-zinc-400 text-sm mt-1 leading-relaxed">{study.description}</p>
                  </div>
                  <div className="flex-shrink-0 text-zinc-500 mt-1">
                    {isOpen
                      ? <ChevronUp size={18} aria-hidden="true" />
                      : <ChevronDown size={18} aria-hidden="true" />}
                  </div>
                </button>

                {/* Accordion panel — embedded PDF */}
                <motion.div
                  id={`cs-panel-${study.id}`}
                  role="region"
                  aria-label={`${study.title} PDF viewer`}
                  initial={false}
                  animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5">
                    <div className="rounded-xl overflow-hidden border border-zinc-700 bg-zinc-800" style={{ height: "75vh" }}>
                      <iframe
                        src={`${study.src}#toolbar=1&navpanes=0&scrollbar=1`}
                        title={study.title}
                        className="w-full h-full border-0"
                        loading="lazy"
                      />
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                      <a
                        href={study.src}
                        download
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-400 hover:text-violet-300 transition-colors"
                        aria-label={`Download ${study.title} PDF`}
                      >
                        <FileText size={13} aria-hidden="true" />
                        Download PDF
                      </a>
                      <span className="text-zinc-700">·</span>
                      <a
                        href={study.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 hover:text-zinc-300 transition-colors"
                        aria-label={`Open ${study.title} in new tab`}
                      >
                        Open in new tab ↗
                      </a>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
