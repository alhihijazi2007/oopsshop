/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        roseBrand: '#C8296B',
        roseDeep: '#7D1442',
        rosePlum: '#A91E5A',
        beige: '#F5E6D3',
        beigeLight: '#FBF3E8',
        blush: '#F7D4E2',
      },
      fontFamily: {
        display: ['"Anton"', 'Impact', '"Arial Narrow"', 'sans-serif'],
        serif: ['"Noto Serif Display"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
