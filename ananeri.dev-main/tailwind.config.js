/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        portfolio: {
          background: '#05070d',
          surface: '#0c1220',
          'surface-raised': '#121b2b',
          border: '#25334a',
          text: '#e8eef8',
          muted: '#a3b2c8',
          accent: '#4d8dff',
          'accent-light': '#78aaff',
        },
      },
    },
  },
  plugins: [],
};
