/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cinema-dark': '#0a0a0f',
        'cinema-navy': '#1a1a2e',
        'cinema-gold': '#d4af37',
        'cinema-blue': '#00d4ff',
        'cinema-red': '#dc143c',
      },
      fontFamily: {
        'bebas': ['Bebas Neue', 'cursive'],
        'roboto': ['Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
