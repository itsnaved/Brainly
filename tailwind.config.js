/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        gray:{
          50: "rgba(255,255,255, 0.5)",
          100: "#eeeeef",
        },
        purple:{
          200: "#e0e7ff",
          400: "#5d56c2",
          600: "#5046e4",
        }
      }
    },
  },
  plugins: [],
}