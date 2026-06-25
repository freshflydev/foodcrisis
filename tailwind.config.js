/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#020402',
        accent: '#84cc16',
        warning: '#ef4444',
        ink: '#f7f7f2',
      },
    },
  },
  plugins: [],
}
