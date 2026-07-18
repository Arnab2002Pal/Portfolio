import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-space-grotesk)"],
        sans: ["var(--font-inter)"],
      },
      colors: {
        canvas: "#f7f7f5",
        paper: "#ffffff",
        ink: {
          DEFAULT: "#0a0a0a",
          2: "#3f3f46",
        },
        muted: "#71717a",
        faint: "#a1a1aa",
        line: {
          DEFAULT: "#e6e6e3",
          strong: "#d6d6d2",
        },
        accent: {
          DEFAULT: "#2563eb",
          soft: "#eff4ff",
        },
      },
    },
  },
  plugins: [],
};

export default config;
