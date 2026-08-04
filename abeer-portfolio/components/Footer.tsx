import { personalInfo } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      className="py-8 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div
            aria-hidden="true"
            className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center"
          >
            <span className="text-white text-[10px] font-bold select-none">A</span>
          </div>
          <span className="text-sm text-zinc-500 dark:text-zinc-500 font-medium">
            {personalInfo.name}
          </span>
        </div>
        <p className="text-xs text-zinc-400 dark:text-zinc-600">
          © {new Date().getFullYear()} · © 2026 Abeer Abujraiban. All rights reserved. 
        </p>
      </div>
    </footer>
  );
}
