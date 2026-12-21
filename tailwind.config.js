/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./*.html",           // Para el index.html en la raíz
    "./dist/**/*.html",   // Para about_me.html y contact.html en dist/
    "./dist/**/*.js",     // Para los scripts JS
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          gold: '#C5A059',
          'gold-dark': '#8A6A2F',
          'gold-light': '#E3CFA3',
          black: '#0A0A0A',
          white: '#FAFAF8',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}