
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
          green: "#1B8F55",
          dark: "#11633B",
          orange: "#F57C00",
          cream: "#FFF7E6",
        },
      },
    },
  },
  plugins: [],
};
