import Link from "next/link";
import LenisProvider from "@/components/LenisProvider";
import DesignNav from "@/components/design/DesignNav";
import DesignHero from "@/components/design/DesignHero";
import DesignGallery from "@/components/design/DesignGallery";
import { DesignThemeProvider } from "@/components/design/DesignThemeContext";
import { personalInfo } from "@/data/portfolio";

export default function DesignPage() {
  return (
    <DesignThemeProvider>
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50">
        <LenisProvider>
          <DesignNav />

          <main id="design-top">
            <DesignHero />
            <DesignGallery />
          </main>

          <footer className="bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 py-12 px-4">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                  <span className="gradient-text font-semibold">{personalInfo.name}</span>
                  {" "} - Design Portfolio
                </p>
                <p className="text-zinc-400 dark:text-zinc-500 text-xs mt-1">{personalInfo.email}</p>
              </div>
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full
                           border border-zinc-300 dark:border-zinc-700
                           text-zinc-500 dark:text-zinc-400 text-sm font-medium
                           hover:border-violet-400 dark:hover:border-violet-600
                           hover:text-violet-600 dark:hover:text-violet-400
                           transition-all duration-200"
              >
                ← Back to Engineering Portfolio
              </Link>
            </div>
          </footer>
        </LenisProvider>
      </div>
    </DesignThemeProvider>
  );
}
