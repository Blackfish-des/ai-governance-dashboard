/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        'brand-navy': '#0F2D6B',
        'brand-teal': '#0D9488',
        'mid-grey':   '#6B7280',
        'light-grey': '#F3F4F6',
      },
    },
  },
  plugins: [],
};
