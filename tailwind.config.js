/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Clash Display', 'Space Grotesk', 'system-ui', 'sans-serif'],
      },
      colors: {
        canvas: '#050A14',
        surface: '#0D1B2A',
        elevated: '#13263B',
        starlight: '#F8F9FA',
        silvermist: '#B0C4DE',
        lantern: '#FFB703',
        mist: 'rgba(119, 141, 169, 0.12)',
      },
    },
  },
  plugins: [],
};
