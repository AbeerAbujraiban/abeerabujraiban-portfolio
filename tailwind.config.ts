import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-fraunces)", "Georgia", "serif"],
      },
      colors: {
        accent: {
          DEFAULT: "#7c3aed",
          light: "#8b5cf6",
          dark: "#a78bfa",
        },
        rose: {
          DEFAULT: "#f43f5e",
        },
      },
      boxShadow: {
        "card-hover": "0 8px 32px -4px rgb(124 58 237 / 0.12)",
        "card-hover-dark": "0 8px 32px -4px rgb(167 139 250 / 0.10)",
        "glow-rose": "0 0 40px -8px rgb(244 63 94 / 0.4)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        blink: "blink 1.2s step-end infinite",
        "fade-up": "fade-up 0.6s ease forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
