/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundColor:{
        graySHOOT:"#4d4d4d"
      },
      colors:{
        graySHOOT:"#4d4d4d"
      }
    },
  },
  plugins: [],
}