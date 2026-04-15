import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "var(--color-brand)",
          deep: "var(--color-brand-deep)",
          ink: "var(--color-brand-ink)",
          mint: "var(--color-mint)",
        },
        canvas: {
          DEFAULT: "var(--color-canvas)",
          warm: "var(--color-canvas-warm)",
        },
        ink: {
          DEFAULT: "var(--color-ink)",
          muted: "var(--color-ink-muted)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        eyebrow: "0.14em",
      },
      borderRadius: {
        card: "1.25rem",
        pill: "999px",
      },
      boxShadow: {
        elevated: "0 24px 48px -24px rgb(8 89 70 / 0.25)",
        tier: "0 8px 24px -12px rgb(8 89 70 / 0.18)",
      },
      transitionTimingFunction: {
        expo: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
} satisfies Config;
