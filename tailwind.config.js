/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "brand-red": "#f20d0d",
        "brand-black": "#111827",
        "brand-white": "#FFFFFF",
        "brand-gray": "#F3F4F6",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "sans-serif"],
      },
      borderRadius: {
        "round-eight": "8px",
      },
    },
  },
  plugins: [],
};
