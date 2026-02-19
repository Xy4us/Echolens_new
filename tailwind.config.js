/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#5EEAD4',
          DEFAULT: '#14B8A6',
          dark: '#0D9488',
        },
        secondary: {
          light: '#A5B4FC',
          DEFAULT: '#6366F1',
          dark: '#4F46E5',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}
