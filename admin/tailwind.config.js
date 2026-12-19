/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,vue}"],
  theme: {
    extend: {
      colors: {
        burgundy: {
          50: "#FBF2F5",
          100: "#F5E1E9",
          400: "#A8506F",
          500: "#8A2E52",
          600: "#742043",
          700: "#681C35",
          800: "#4E1427",
          900: "#3A0E1D",
        },
        champagne: {
          100: "#F7EFE4",
          200: "#E9D9C2",
          300: "#D8BFA0",
          400: "#C9AB84",
          500: "#B89B68",
        },
        gold: {
          300: "#D4BC8B",
          400: "#C9AC72",
          500: "#B89B68",
          600: "#9E8252",
        },
        ivory: "#FAF8F5",
        charcoal: "#252329",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};
