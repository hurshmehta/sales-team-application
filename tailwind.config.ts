import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Paramount Life Group brand: deep emerald green on white.
        accent: {
          DEFAULT: "#047857", // emerald-700
          dark: "#065F46", // emerald-800
          light: "#D1FAE5", // emerald-100
        },
        paper: "#F7FAF7",
        // The neutral ramp is green-tinted so every shared neutral class
        // across the site, the form, and the admin renders in the brand's
        // green and white palette (dark green text, pale green surfaces).
        neutral: {
          50: "#F4F7F4",
          100: "#E5EEE5",
          200: "#CCDDCC",
          300: "#A5C2A7",
          400: "#79A17E",
          500: "#57825F",
          600: "#43684B",
          700: "#36543D",
          800: "#2A4231",
          900: "#152A1C",
          950: "#0B1C11",
        },
      },
      fontFamily: {
        display: ["Georgia", "'Times New Roman'", "Times", "serif"],
        sans: [
          "system-ui",
          "-apple-system",
          "'Segoe UI'",
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
