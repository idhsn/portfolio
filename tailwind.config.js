/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'race-black': '#000000',
        'race-red': '#FF2800',
        'race-white': '#FFFFFF',
      },
      fontFamily: {
        'display': ['"Bebas Neue"', 'sans-serif'],
        'body': ['"Inter"', 'sans-serif'],
        'hand': ['"Permanent Marker"', 'cursive'], // New Handwritten Font
      },
    },
  },
  plugins: [],
}
