import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#002B5B",
        gold: "#FFD54F",
        offwhite: "#FAFAFA",
        charcoal: "#1B1B1B",
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Inter", "sans-serif"],
      },
      spacing: {
        "large-leading": "1.75rem",
      },
    },
  },
  plugins: [],
};
export default config;