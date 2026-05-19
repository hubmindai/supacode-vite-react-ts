/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F4F4F1",
        "cream-deep": "#ECEBE5",
        paper: "#FBFAF6",
        ink: "#1A1A1A",
        "ink-soft": "#2E2E2C",
        mute: "#6C6A63",
        coral: "#D85A3E",
        "coral-deep": "#B84628",
      },
      fontFamily: {
        display: ['"Fraunces"', "serif"],
        sans: ['"Inter Tight"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      borderRadius: { lg: "0", md: "0", sm: "0" },
    },
  },
  plugins: [],
};
