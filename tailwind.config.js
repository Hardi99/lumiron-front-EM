/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'tessan-green': '#1a332e',
        'tessan-green-light': '#2a453e',
      },
      letterSpacing: {
        'tessan': '0.3em',
      }
    },
  },
  plugins: [],
};