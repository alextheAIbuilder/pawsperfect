import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "sky-soft": "#DBEAFE",
        "sky-mid": "#BFDBFE",
        "sky-deep": "#93C5FD",
        coral: "#F97316",
        "coral-light": "#FB923C",
        "coral-dark": "#EA6B00",
        "sky-dark": "#1D4ED8",
        "navy": "#1E3A5F",
        "paw-gray": "#6B7280",
      },
      fontFamily: {
        fredoka: ["Fredoka One", "cursive"],
        nunito: ["Nunito", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
