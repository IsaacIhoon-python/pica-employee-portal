/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pica: {
          blue: '#0A66C2',
          dark: '#0B1F33'
        }
      }
    },
  },
  plugins: [],
}