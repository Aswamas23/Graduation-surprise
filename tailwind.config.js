/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        purple: {
          deep: '#54218F',
          dark: '#35105F',
          lavender: '#B99AE8',
          light: '#EDE4FA',
          silver: '#D9D5E2',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Lato', 'sans-serif'],
        handwriting: ['"Dancing Script"', 'cursive'],
      },
    },
  },
  plugins: [],
}
