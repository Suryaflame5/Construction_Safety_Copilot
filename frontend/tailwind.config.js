/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'amber-alert': '#F59E0B',
        'red-alert': '#EF4444',
        'dark-slate': '#0D1117',
        'surface': '#1C2333',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Rajdhani', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
