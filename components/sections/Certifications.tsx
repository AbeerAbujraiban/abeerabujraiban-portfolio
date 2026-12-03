"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, BookOpen } from "lucide-react";
import { certifications } from "@/data/portfolio";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Lightbox from "@/components/ui/Lightbox";

const coursesIds = ["ccna", "cybersecurity", "intro-cybersecurity", "intro-modern-ai", "digital-awareness", "resume-with-ai"];

const certGroups = [
  {
    label: "Courses",
    icon: BookOpen,
    color: "text-indigo-600 dark:text-indigo-400",
    iconBg: "from-indigo-100 to-blue-100 dark:from-indigo-900/40 dark:to-blue-900/30",
    ids: coursesIds,
  },
];

const coursesCerts = certifications.filter((c) => coursesIds.includes(c.id));
export default function Certifications({ availableImages }: { availableImages: string[] }) {
  const certImages = coursesCerts.filter((c) => availableImages.includes(c.image)).map((c) => ({ src: c.image, alt: c.name }));
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section id="certifications" aria-labelledby="certs-heading" className="py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <AnimatedSection>
          <span className="section-label">Certifications</span>
          <h2
            id="certs-heading"
            className="font-display font-semibold text-4xl sm:text-5xl tracking-tight text-zinc-900 dark:text-zinc-50 mt-3 mb-4 leading-tight"
          >
            <span className="italic gradient-text">Credentials.</span>
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 mb-16 text-sm">
            Click any card to view or verify the certificate.
          </p>
        </AnimatedSection>

        <div className="space-y-12">
          {certGroups.map((group) => {
            const GroupIcon = group.icon;
            const groupItems = group.ids.map((id) => {
              const cert = certifications.find((c) => c.id === id)!;
              const flatIndex = certImages.findIndex((c) => c.src === cert.image);
              return { ...cert, flatIndex };
            });

            return (
              <div key={group.label}>
                <AnimatedSection>
                  <div className="flex items-center gap-2.5 mb-5">
                    <GroupIcon size={15} className={group.color} aria-hidden="true" />
                    <h3 className={`text-[11px] font-bold uppercase tracking-[0.18em] ${group.color}`}>
                      {group.label}
                    </h3>
                    <div className="flex-1 h-px bg-zinc-200 dark:bg-zinc-800 ml-1" />
                  </div>
                </AnimatedSection>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {groupItems.map((cert, i) => (
                    <AnimatedSection key={cert.id} delay={i * 0.07}>
                      <motion.button
                        onClick={() => {
                          if (cert.flatIndex >= 0) setLightboxIndex(cert.flatIndex);
                          else if (cert.verificationUrl) window.open(cert.verificationUrl, "_blank", "noopener,noreferrer");
                        }}
                        disabled={cert.flatIndex < 0 && !cert.verificationUrl}
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.2 }}
                        className="card card-hover w-full text-left p-5 group focus-visible:ring-2 focus-visible:ring-violet-600 rounded-2xl"
                        aria-label={`${cert.flatIndex >= 0 ? "View" : "Verify"} ${cert.name} certificate`}
                      >
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${group.iconBg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                          <Award size={18} className={group.color} aria-hidden="true" />
                        </div>
                        <h4 className="font-semibold text-zinc-900 dark:text-zinc-50 text-sm leading-snug mb-1">
                          {cert.name}
                        </h4>
                        {cert.issuer && (
                          <p className={`text-xs font-medium mb-2 ${group.color}`}>
                            {cert.issuer}
                          </p>
                        )}
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                          {cert.description}
                        </p>
                        <span className="mt-3 inline-flex text-[11px] font-semibold tracking-wide text-violet-500 dark:text-violet-400 group-hover:text-violet-700 dark:group-hover:text-violet-300 transition-colors">
                          {cert.flatIndex >= 0 ? "View Certificate →" : cert.verificationUrl ? "Verify Certificate ↗" : "Certificate unavailable"}
                        </span>
                      </motion.button>
                    </AnimatedSection>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Lightbox
        images={certImages}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={() =>
          setLightboxIndex((i) =>
            i !== null ? (i - 1 + certImages.length) % certImages.length : null
          )
        }
        onNext={() =>
          setLightboxIndex((i) =>
            i !== null ? (i + 1) % certImages.length : null
          )
        }
      />
    </section>
  );
}
