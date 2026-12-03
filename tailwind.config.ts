import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F4FCFB",
        ink: "#162630",
        body: "#475569",
        coral: "#FF5E7E",
        ocean: "#2D7DD2",
        mint: "#10B981",
        "mint-soft": "#A7F3D0",
        "mint-wash": "#E6F2F1",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
