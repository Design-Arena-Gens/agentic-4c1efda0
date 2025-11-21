/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: "#ff453a",
          50: "#fff0ef",
          100: "#ffe0de",
          200: "#ffbeb9",
          300: "#ff9b93",
          400: "#ff796e",
          500: "#ff5648",
          600: "#ff453a",
          700: "#d1372f",
          800: "#a32924",
          900: "#751b19"
        }
      }
    },
  },
  plugins: [],
};

