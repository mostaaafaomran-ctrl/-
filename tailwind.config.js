/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1E3A5F', // Dark Blue
          dark: '#162A45',
        },
        secondary: {
          DEFAULT: '#F97316', // Orange
          dark: '#EA580C',
        },
      },
    },
  },
  plugins: [],
}
