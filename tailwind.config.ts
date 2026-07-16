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
        cream: {
          DEFAULT: "#FAF6F1",
          soft: "#F3EDE4",
          warm: "#EDE4D8",
        },
        charcoal: {
          DEFAULT: "#2B2622",
          muted: "#5C534C",
          soft: "#7A7168",
        },
        terracotta: {
          DEFAULT: "#C17A56",
          dark: "#A46342",
          deep: "#8B5238",
          light: "#D4A088",
        },
        sage: {
          DEFAULT: "#8A9A7E",
          soft: "#A8B59E",
          muted: "#6F7F64",
        },
        whatsapp: "#25D366",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "1.75rem",
      },
      boxShadow: {
        soft: "0 8px 30px rgba(43, 38, 34, 0.08)",
        card: "0 12px 40px rgba(43, 38, 34, 0.1)",
        float: "0 16px 48px rgba(43, 38, 34, 0.14)",
      },
      animation: {
        "pulse-soft": "pulse-soft 2.4s ease-in-out infinite",
      },
      keyframes: {
        "pulse-soft": {
          "0%": {
            transform: "scale(1)",
            boxShadow: "0 0 0 0 rgba(37, 211, 102, 0.45)",
          },
          "50%": {
            transform: "scale(1.04)",
            boxShadow: "0 0 0 12px rgba(37, 211, 102, 0)",
          },
          "100%": {
            transform: "scale(1)",
            boxShadow: "0 0 0 0 rgba(37, 211, 102, 0.45)",
          },
        },
      },
    },
  },
  plugins: [],
};
export default config;
