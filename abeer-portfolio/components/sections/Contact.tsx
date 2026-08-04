import AnimatedSection from "@/components/ui/AnimatedSection";
import { personalInfo } from "@/data/portfolio";
import { Mail, Github, Linkedin, MapPin, Phone, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-28 md:py-36 bg-zinc-100/50 dark:bg-zinc-900/30"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <span className="section-label">Get in touch</span>
        </AnimatedSection>

        <div className="max-w-3xl">
          <AnimatedSection delay={0.08}>
            <h2
              id="contact-heading"
              className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.95] text-zinc-900 dark:text-zinc-50 mt-3 mb-6"
            >
              Let&apos;s work
              <br />
              <span className="italic gradient-text">together.</span>
            </h2>
            <p className="text-base sm:text-lg text-zinc-500 dark:text-zinc-400 mb-10 leading-[1.8] max-w-lg">
              I&apos;m actively looking for a software engineering training or
              internship. Whether you have a role, a project, or just want to say
              hi — my inbox is always open.
            </p>
          </AnimatedSection>

          {/* Primary CTA buttons */}
          <AnimatedSection delay={0.16}>
            <div className="flex flex-wrap gap-3 mb-12">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full
                           bg-gradient-to-r from-violet-600 to-indigo-600
                           hover:from-violet-700 hover:to-indigo-700
                           text-white font-semibold text-base
                           shadow-lg shadow-violet-500/20
                           hover:shadow-xl hover:shadow-violet-500/30
                           hover:-translate-y-0.5 active:translate-y-0
                           transition-all duration-200"
              >
                <Mail size={19} aria-hidden="true" />
                {personalInfo.email}
              </a>

              <a
                href={personalInfo.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full
                           border border-zinc-300 dark:border-zinc-700
                           bg-white dark:bg-zinc-900
                           text-zinc-700 dark:text-zinc-300
                           font-semibold text-base
                           hover:border-violet-400 dark:hover:border-violet-600
                           hover:text-violet-700 dark:hover:text-violet-300
                           hover:-translate-y-0.5 active:translate-y-0
                           transition-all duration-200
                           shadow-sm"
              >
                <MessageCircle size={19} aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </AnimatedSection>

          {/* Footer link row */}
          <AnimatedSection delay={0.24}>
            <div
              className="flex flex-wrap items-center gap-x-7 gap-y-4 pt-8 border-t border-zinc-200 dark:border-zinc-800"
              aria-label="Contact links"
            >
              {personalInfo.github && (
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                >
                  <Github size={17} aria-hidden="true" />
                  GitHub
                </a>
              )}

              {personalInfo.linkedin && (
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                >
                  <Linkedin size={17} aria-hidden="true" />
                  LinkedIn
                </a>
              )}

              <span className="inline-flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-500">
                <MapPin size={17} aria-hidden="true" />
                {personalInfo.location}
              </span>

              <a
                href={`tel:+${personalInfo.phone}`}
                aria-label={`Call ${personalInfo.phoneDisplay}`}
                className="inline-flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
              >
                <Phone size={17} aria-hidden="true" />
                {personalInfo.phoneDisplay}
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
