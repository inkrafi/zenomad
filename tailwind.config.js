/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        interface: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#f4f6f8',
          100: '#e4e8ed',
          200: '#cbd4dc',
          300: '#a6b6c3',
          400: '#7a91a4',
          500: '#5a758b',
          600: '#465d72',
          700: '#394b5e',
          800: '#314050',
          900: '#2c3643',
          950: '#1d2530',
        },
      },
    },
  },
  plugins: [],
}
