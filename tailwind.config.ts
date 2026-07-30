import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "pa-red": "#E30613",
        "pa-red-dark": "#B8050F",
        "pa-red-light": "#FF4B54",
        "pa-navy": "#0B2265",
        "pa-navy-dark": "#071A4D",
        "pa-navy-light": "#1B3A8C",
        "pa-bg": "#FBFBFC",
        "pa-paper": "#FFFFFF",
        "pa-ink": "#1A1F2E",
        "pa-slate": "#5B6274",
        "pa-line": "#E7E9F0",
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "20px",
        pill: "999px",
        blob: "48px",
      },
      maxWidth: {
        page: "1280px",
      },
      backgroundImage: {
        "pa-wave": "linear-gradient(120deg, #0B2265 0%, #0B2265 46%, #E30613 46%, #E30613 100%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "circuit-pulse": {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "0.9" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both",
        "circuit-pulse": "circuit-pulse 3.5s ease-in-out infinite",
        "slide-up": "slide-up 0.6s cubic-bezier(0.16,1,0.3,1) both",
        "fade-in": "fade-in 0.5s ease-out both",
        "scale-in": "scale-in 0.4s cubic-bezier(0.16,1,0.3,1) both",
        "shimmer": "shimmer 2s linear infinite",
        "float": "float 3s ease-in-out infinite",
      },
      screens: {
        xs: "475px",
      },
    },
  },
  plugins: [],
};

export default config;
