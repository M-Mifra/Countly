/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#5748EB",
        secondary: "#1B185F",
        background: {
          light: "#F1EEF9",
          dark: "#1a1a1a",
        },
      },
    },
  },
  plugins: [],
};
