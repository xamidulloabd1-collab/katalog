import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: { DEFAULT: "#541C32", 50: "#f8f1f4", 100: "#ecd6de", 200: "#d7a8b8", 300: "#be7990", 400: "#9f4f6c", 500: "#7c2f4c", 600: "#5f1f38", 700: "#541C32", 800: "#3d1424", 900: "#2a0d19" },
        champagne: { DEFAULT: "#F5F0E6", 50: "#fbf9f4", 100: "#F5F0E6", 200: "#ebe2cf", 300: "#dccdb0", 400: "#c8b38d" },
        gold: { DEFAULT: "#B69A65", 50: "#faf6ee", 100: "#f1e7d2", 200: "#e1cda3", 300: "#cdb27c", 400: "#B69A65", 500: "#9e8350", 600: "#7f6a3f", 700: "#60502f" },
        charcoal: { DEFAULT: "#252321", 50: "#f4f4f3", 100: "#e4e3e0", 200: "#c9c7c1", 300: "#a6a39a", 400: "#7e7a70", 500: "#5f5b53", 600: "#48453f", 700: "#363330", 800: "#252321", 900: "#161514" },
        taupe: { DEFAULT: "#C4B6A6", 50: "#f6f4f1", 100: "#e8e2da", 200: "#d4c8ba", 300: "#C4B6A6", 400: "#a89783", 500: "#8b7862" },
        gallery: { DEFAULT: "#FFFDFA", 50: "#ffffff", 100: "#FFFDFA", 200: "#f5f0e6" },
        bg: "var(--bg)", surface: "var(--surface)", ink: "var(--ink)",
        "ink-muted": "var(--ink-muted)", accent: "var(--accent)",
        "accent-2": "var(--accent-2)", line: "var(--line)",
      },
      fontFamily: { editorial: ["var(--font-editorial)"], ui: ["var(--font-ui)"] },
      boxShadow: {
        soft: "var(--shadow-soft)",
        glow: "0 0 0 1px rgba(182,154,101,.3), 0 8px 32px rgba(182,154,101,.25)",
        lift: "0 12px 40px -12px rgba(37,35,33,.25)",
      },
      borderRadius: { xl: "12px", "2xl": "16px" },
      keyframes: {
        "fade-up": { from: { opacity: "0", transform: "translateY(8px)" }, to: { opacity: "1", transform: "none" } },
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
        "slide-in-right": { from: { opacity: "0", transform: "translateX(12px)" }, to: { opacity: "1", transform: "none" } },
        "scale-in": { from: { opacity: "0", transform: "scale(.96)" }, to: { opacity: "1", transform: "none" } },
        "marquee": { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
      },
      animation: {
        "fade-up": "fade-up .5s cubic-bezier(.2,.7,.2,1) both",
        "fade-in": "fade-in .35s ease both",
        "slide-in-right": "slide-in-right .4s cubic-bezier(.2,.7,.2,1) both",
        "scale-in": "scale-in .3s cubic-bezier(.2,.7,.2,1) both",
        "marquee": "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
