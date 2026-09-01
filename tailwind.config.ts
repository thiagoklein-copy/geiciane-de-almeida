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
        stone: {
          DEFAULT: "#F4F2EF",
          soft: "#EAE7E2",
          muted: "#D8D4CD",
        },
        slate: {
          DEFAULT: "#1F2937",
          deep: "#22262B",
          muted: "#4B5563",
          soft: "#6B7280",
        },
        bronze: {
          DEFAULT: "#B8874F",
          dark: "#9A7040",
          light: "#D4A96A",
        },
        whatsapp: "#25D366",
      },
      fontFamily: {
        display: ["var(--font-sora)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "0.5rem",
        xl: "0.625rem",
        "2xl": "0.75rem",
        "3xl": "0.875rem",
      },
      boxShadow: {
        soft: "0 4px 24px rgba(31, 41, 55, 0.07)",
        card: "0 8px 32px rgba(31, 41, 55, 0.1)",
        float: "0 12px 40px rgba(31, 41, 55, 0.14)",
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
            boxShadow: "0 0 0 0 rgba(37, 211, 102, 0)",
          },
        },
      },
    },
  },
  plugins: [],
};
export default config;
