/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#092B57',
          deep: '#072246',
          soft: '#10396E',
        },
        royal: {
          DEFAULT: '#1268B3',
          hover: '#0E5594',
        },
        sky: {
          tint: '#EAF4FC',
          border: '#D1E6F7',
        },
        surface: {
          white: '#FFFFFF',
          grey: '#F5F7FA',
          muted: '#E8EDF3',
        },
        ink: {
          DEFAULT: '#17263B',
          secondary: '#4A5B71',
          muted: '#6D7D91',
        },
        amber: {
          accent: '#FFC928',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Manrope"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 20px 50px -20px rgba(9, 43, 87, 0.12)',
        card: '0 10px 30px -12px rgba(9, 43, 87, 0.08)',
        subtle: '0 1px 3px rgba(9, 43, 87, 0.06)',
      },
      borderRadius: {
        editorial: '1.25rem',
      },
    },
  },
  plugins: [],
};
