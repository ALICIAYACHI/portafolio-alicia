import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        periwinkle: "#BFD4FF",
        marino: "#0B2A6F",
        crema: "#FFF8F0",
        coral: "#FF6B5E",
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
