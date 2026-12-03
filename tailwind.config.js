/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
      },
      colors: {
        canvas: '#07080d',
        surface: '#0d0f17',
        elevated: '#131622',
        ink: '#f4f3ef',
        muted: '#9ca3af',
        accent: {
          blue: '#3b82f6',
          violet: '#8b5cf6',
        },
      },
      backgroundImage: {
        'radial-glow':
          'radial-gradient(circle at 50% 0%, rgba(99, 102, 241, 0.14), transparent 60%)',
      },
    },
  },
  plugins: [],
};
