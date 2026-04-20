import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Green palette — replaces navy throughout
        forest: {
          950: "#061510",
          900: "#0a1f10",
          800: "#0d2818",
          700: "#0f2d1a",
          600: "#1a4a2e",
          500: "#2d6a4f",
          400: "#3d8a65",
        },
        // Keep gold and cream unchanged
        gold: {
          300: "#e8d08a",
          400: "#d9b96a",
          500: "#c9a84c",
          600: "#b8923a",
          700: "#9a7a2e",
        },
        cream: "#f5efe0",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        arabic: ["var(--font-amiri)", "serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #c9a84c 0%, #e8d08a 50%, #c9a84c 100%)",
        "forest-gradient": "linear-gradient(180deg, #061510 0%, #0d2818 50%, #0f2d1a 100%)",
      },
      animation: {
        "pattern-drift": "patternDrift 40s linear infinite",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        patternDrift: {
          "0%": { transform: "translateX(0) translateY(0)" },
          "100%": { transform: "translateX(-80px) translateY(-80px)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
