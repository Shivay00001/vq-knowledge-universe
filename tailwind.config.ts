import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a1020",
        "ink-2": "#101830",
        line: "#243052",
        parchment: "#f2e8d5",
        muted: "#9aa4bd",
        faint: "#5c6784",
        gold: "#c9a227",
        st: {
          none: "#5c6784",
          researching: "#c08a3e",
          drafting: "#4f7fbf",
          done: "#5f8f6a",
        },
      },
      fontFamily: {
        serif: ["var(--font-garamond)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
        deva: ["var(--font-deva)", "serif"],
      },
      borderRadius: {
        sm: "2px",
        DEFAULT: "4px",
        md: "4px",
      },
      spacing: {
        18: "4.5rem",
      },
      maxWidth: {
        page: "680px",
      },
    },
  },
  plugins: [],
};

export default config;
