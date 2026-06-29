/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: "#b8923f",
        "gold-light": "#d8b75f",
        ink: "#0e1119",
        "ink-soft": "#181d2b",
        "ink-panel": "#10141f",
        parchment: "#f3ecdc",
        slate2: "#a89e87",
      },
      fontFamily: {
        serif: ["Georgia", "Times New Roman", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      maxWidth: {
        shell: "1180px",
      },
    },
  },
  plugins: [],
};
