import type { Config } from "tailwindcss";

/**
 * 80/20 VISION product-led rebrand tokens (Figma "✦ 8020 VISION — Product-led Rebrand").
 * Legacy names (obsidian, graphite, bone, lilac, ultraviolet) are remapped to the new palette
 * so older pages such as Events and Sound inherit the new brand.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx,mdx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Interface
        obsidian: "#0a0b0f",
        card: "#12141a",
        line: "#292c36",
        "line-2": "#2c2d36",
        fg: "#f4f5f7",
        muted: "#a1a5b2",
        soft: "#b7bac5",
        dim: "#737a8b",
        faint: "#8a8996",
        cta: {
          DEFAULT: "#e19c6d",
          ink: "#101014",
          hover: "#eaae84",
          active: "#d18a5a",
        },
        lavender: "#b594d7",
        silver: "#c7c3c5",
        // Brand palette
        "obsidian-deep": "#0b0a0e",
        smoke: "#141219",
        violet: "#8c50da",
        orchid: "#c17be5",
        rose: "#ea8c9c",
        amber: "#e19c6d",
        signal: "#f67730",
        // Legacy aliases
        graphite: "#12141a",
        bone: "#f4f5f7",
        stone: "#12141a",
        ultraviolet: "#8c50da",
        lilac: "#b594d7",
        electric: "#8c50da",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
        wordmark: ["var(--font-michroma)", "system-ui", "sans-serif"],
        tagline: ["var(--font-michroma)", "system-ui", "sans-serif"],
        unbounded: ["var(--font-unbounded)", "system-ui", "sans-serif"],
        display: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        accent: ["var(--font-instrument-serif)", "Georgia", "serif"],
        "serif-display": ["var(--font-cormorant)", "Georgia", "serif"],
        app: ["var(--font-syne)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        page: "1440px",
      },
      backgroundImage: {
        brand:
          "linear-gradient(90deg,#A68ADA 0%,#D2BDEB 24%,#F4F2F4 48%,#F3D6C4 70%,#E19C6D 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
