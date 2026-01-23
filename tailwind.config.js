/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#1b2666',      // Dark blue - primary dark, headers, footer
          primary: '#008fc4',    // Light blue/cyan - primary actions, accents
          light: '#afc3ce',      // Light blue-gray - light backgrounds, subtle elements
          accent: '#e0a503',     // Yellow/gold - highlights, CTAs, important elements
          pale: '#eee8ef',       // Light purple/pink - very light backgrounds
        },
      },
    },
  },
  plugins: [],
};
