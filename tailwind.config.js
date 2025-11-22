/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#FF6B6B', // Example focus color
        secondary: '#4ECDC4', // Example break color
        accent: '#FFE66D',
        background: '#F7FFF7',
        text: '#292F36',
      },
    },
  },
  plugins: [],
}
