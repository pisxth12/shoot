/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundColor:{
        graySHOOT:"#4d4d4d",
        pinkSHOOT:"#de4e85"
      },
      colors:{
        graySHOOT:"#4d4d4d",
        pinkSHOOT:"#de4e85"
      }
    },
  },
  plugins: [
     require('tailwind-scrollbar-hide')
  ],
}