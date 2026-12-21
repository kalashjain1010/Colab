/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FAF8F4",
        surface: "#FFFFFF",
        ink: {
          DEFAULT: "#171614",
          muted: "#5F5B55",
          subtle: "#8A857D",
        },
        line: {
          DEFAULT: "#E7E2DA",
          strong: "#D3CCC1",
        },
        brand: {
          50: "#EFF3FF",
          100: "#DEE6FF",
          200: "#BCCDFE",
          300: "#8FA9FB",
          400: "#5C80F3",
          500: "#3A5FE6",
          600: "#2747CF",
          700: "#1F38A8",
          800: "#1C3087",
          900: "#172660",
        },
        lime: {
          100: "#F4FBD3",
          200: "#E8F7A6",
          300: "#D6EF6C",
          400: "#C2E23C",
          700: "#4C5C0C",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(2.5rem, 6vw, 4.5rem)", { lineHeight: "1.02", letterSpacing: "-0.035em" }],
        "display-lg": ["clamp(2rem, 4vw, 3rem)", { lineHeight: "1.08", letterSpacing: "-0.025em" }],
        "display-md": ["clamp(1.5rem, 2.6vw, 2rem)", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
      },
      borderRadius: {
        control: "0.75rem",
        card: "1.25rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(23,22,20,0.04), 0 1px 1px rgba(23,22,20,0.03)",
        "card-hover": "0 12px 32px -14px rgba(23,22,20,0.22), 0 2px 4px rgba(23,22,20,0.04)",
        pop: "0 24px 64px -20px rgba(23,22,20,0.35)",
      },
      maxWidth: {
        page: "72rem",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "dialog-in": {
          from: { opacity: "0", transform: "translate(-50%, -48%) scale(0.98)" },
          to: { opacity: "1", transform: "translate(-50%, -50%) scale(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s cubic-bezier(0.2, 0.7, 0.2, 1) both",
        "fade-in": "fade-in 0.2s ease-out both",
        "dialog-in": "dialog-in 0.2s cubic-bezier(0.2, 0.7, 0.2, 1) both",
      },
    },
  },
  plugins: [],
};
