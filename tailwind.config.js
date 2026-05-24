/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        clm: {
          red: "#8B0000",
          dark: "#29363c",
          light: "#f8f9fa",
          gray: "#6c757d",
        },
        paper: "#f4f1e8",
        ink: "#1a1a1a",
        accent: "#8B0000",
      },
      fontFamily: {
        sans: ["Open Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
}
