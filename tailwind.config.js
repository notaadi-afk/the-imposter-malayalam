/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Warm cream is the PRIMARY foundation — most screens live here.
        cream: "#FFF8EC",
        paper: "#FFFFFF",
        // Deep ink is used deliberately, for dramatic/contrast moments
        // only (reveal atmosphere, hand-off, verdict panel) — not as the
        // default page background.
        ink: "#1A1714",
        gold: "#FFC93C",
        goldDeep: "#E0A800",
        orange: "#FF8C3B",
        coral: "#FF5C5C",
        coralDeep: "#D63E3E",
        muted: "#8A8175",
      },
      fontFamily: {
        display: ["'Baloo 2'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
      borderRadius: {
        card: "1.75rem",
      },
      boxShadow: {
        gold: "0 8px 24px -8px rgba(224, 168, 0, 0.35)",
        coral: "0 8px 24px -8px rgba(255, 92, 92, 0.35)",
        soft: "0 2px 12px -4px rgba(26, 23, 20, 0.12)",
      },
    },
  },
  plugins: [],
};
