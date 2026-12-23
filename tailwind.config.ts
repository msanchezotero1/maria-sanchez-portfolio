import type { Config } from "tailwindcss";

// Every color reads from the CSS variables in app/globals.css, stored as
// RGB channels so opacity modifiers like `text-canvas/80` keep working.
const token = (name: string) => `rgb(var(--color-${name}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // About 60% white, 30% black, 10% color
        canvas: token("canvas"),
        ink: token("ink"),
        "ink-muted": token("ink-muted"),
        hairline: token("hairline"),
        cta: token("cta"),
        "cta-hover": token("cta-hover"),
        detail: token("detail"),
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "Times New Roman", "serif"],
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
      },
      fontSize: {
        base: ["17px", "28px"],
        hero: ["84px", { lineHeight: "1", letterSpacing: "-0.02em" }],
        "hero-mobile": ["46px", { lineHeight: "1.04", letterSpacing: "-0.015em" }],
        h2: ["54px", { lineHeight: "1.06", letterSpacing: "-0.015em" }],
        "h2-mobile": ["36px", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
        h3: ["26px", "1.2"],
        metric: ["34px", "1.12"],
      },
      maxWidth: {
        content: "1200px",
      },
      borderRadius: {
        btn: "0px",
        card: "0px",
      },
    },
  },
  plugins: [],
};

export default config;
