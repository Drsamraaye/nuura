import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#7B4B6A", // Dusty Plum
          muted: "#E6C1CF", // Blush Mauve (as a muted version of plum)
        },
        secondary: "#E6C1CF", // Blush Mauve
        background: "#FBFAF9", // Pearl White
        foreground: "#3A2F35", // Deep Cocoa
        muted: "#7A6A70",
        accent: "#D6B27C", // Soft Champagne
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
