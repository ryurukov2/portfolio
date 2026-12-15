/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"] },
      colors: {
        bg: "#0b0f17",
        surface: "#131a26",
        "surface-2": "#1a2333",
        line: "#243044",
        accent: { DEFAULT: "#facc15", soft: "#fde68a" },
      },
      keyframes: {
        "fade-in": { from: { opacity: 0 }, to: { opacity: 1 } },
        "pop-in": { from: { opacity: 0, transform: "translateY(12px) scale(.97)" }, to: { opacity: 1, transform: "none" } },
        "sheet-in": { from: { opacity: 0, transform: "translateY(40px)" }, to: { opacity: 1, transform: "none" } },
      },
      animation: {
        "fade-in": "fade-in .2s ease-out",
        "pop-in": "pop-in .25s cubic-bezier(.2,.8,.2,1)",
        "sheet-in": "sheet-in .3s cubic-bezier(.2,.8,.2,1)",
      },
    },
  },
  plugins: [],
};
