import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: "#2C4A3B", dark: "#1F3A2C", deep: "#193024" },
        tan: { DEFAULT: "#BE8B5E", light: "#C9A07A", dark: "#A6764A" },
        cream: "#FAF8F2",
        sand: "#F4F1E8",
        charcoal: "#2A2A2A",
        warmgrey: "#6B6B6B",
      },
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        body: ["Montserrat", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
