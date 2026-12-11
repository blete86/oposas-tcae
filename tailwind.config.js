/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sas: {
          50: '#eefbf5',
          100: '#d6f5e6',
          200: '#b0ebd0',
          500: '#009968',
          600: '#007A53',
          700: '#006142',
          800: '#004d35',
          900: '#003826',
        }
      }
    },
  },
  plugins: [],
};
