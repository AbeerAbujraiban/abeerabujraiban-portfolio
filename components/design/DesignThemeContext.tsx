"use client";

import { createContext, useContext, useEffect, useState } from "react";

const DESIGN_KEY = "design-theme";
const MAIN_KEY   = "theme"; // next-themes default storage key

interface Ctx { isDark: boolean; toggle: () => void; mounted: boolean }

const DesignThemeContext = createContext<Ctx>({ isDark: false, toggle: () => {}, mounted: false });

export function DesignThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark,  setIsDark]  = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const pref = localStorage.getItem(DESIGN_KEY) ?? "light";
    const dark = pref === "dark";
    setIsDark(dark);
    applyToHtml(dark);

    return () => {
      // Restore main page theme when leaving the design page
      const main = localStorage.getItem(MAIN_KEY);
      const sysDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      applyToHtml(main === "dark" || ((!main || main === "system") && sysDark));
    };
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    localStorage.setItem(DESIGN_KEY, next ? "dark" : "light");
    applyToHtml(next);
  };

  return (
    <DesignThemeContext.Provider value={{ isDark, toggle, mounted }}>
      {children}
    </DesignThemeContext.Provider>
  );
}

export const useDesignTheme = () => useContext(DesignThemeContext);

function applyToHtml(dark: boolean) {
  if (dark) document.documentElement.classList.add("dark");
  else       document.documentElement.classList.remove("dark");
}
