/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#e0f2fe', 
          DEFAULT: '#0ea5e9', 
          dark: '#0369a1', 
        },
      },
    },
  },
  plugins: [],
}