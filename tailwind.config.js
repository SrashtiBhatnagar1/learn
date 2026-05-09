/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./pages/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        accent: '#16a34a',
        accent2: '#15803d'
      },
      borderRadius: {
        '2xl': '1rem'
      }
    }
  },
  plugins: []
};
