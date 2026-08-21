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
        luxury: {
          black: "#050505",
          charcoal: "#151515",
          "charcoal-light": "#222222",
          "charcoal-muted": "#1a1a1a",
        },
        gold: {
          light: "#F2D28A",
          DEFAULT: "#D4AF37",
          dark: "#C99A3D",
          deep: "#997A15",
          gradient: "linear-gradient(135deg, #F2D28A 0%, #D4AF37 50%, #997A15 100%)",
        },
        blush: {
          light: "#F4B6BA",
          DEFAULT: "#EFA6AD",
          dark: "#D98791",
        },
        ivory: {
          DEFAULT: "#FFF8F0",
          warm: "#F7F3ED",
        },
        softgray: "#B8B0A8",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        accent: ["var(--font-great-vibes)", "cursive"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #F2D28A 0%, #D4AF37 50%, #997A15 100%)",
        "gold-gradient-hover": "linear-gradient(135deg, #FFF0B8 0%, #E6C24A 50%, #B3901C 100%)",
        "blush-gradient": "linear-gradient(135deg, #F4B6BA 0%, #EFA6AD 50%, #D98791 100%)",
        "dark-gradient": "linear-gradient(180deg, rgba(5,5,5,0.7) 0%, rgba(5,5,5,0.95) 100%)",
        "card-gradient": "linear-gradient(145deg, rgba(25,25,25,0.8) 0%, rgba(10,10,10,0.95) 100%)",
      },
      boxShadow: {
        "gold-glow": "0 0 25px rgba(212, 175, 55, 0.25)",
        "gold-glow-lg": "0 0 40px rgba(212, 175, 55, 0.4)",
        "blush-glow": "0 0 25px rgba(239, 166, 173, 0.3)",
      },
      animation: {
        "shimmer": "shimmer 3s infinite linear",
        "float": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
