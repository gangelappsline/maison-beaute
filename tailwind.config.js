/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF7F2',
        cream: '#F2ECE3',
        sand: '#E6D8C7',
        nude: '#D8BBA4',
        gold: {
          DEFAULT: '#B08D57',
          light: '#D4B98D',
          dark: '#8C6C3E',
        },
        ink: '#191917',
        graphite: '#484641',
        muted: '#817A70',
        success: '#52705B',
        danger: '#9A4D46',
      },
      fontFamily: {
        display: ['"Playfair Display Variable"', 'Georgia', 'serif'],
        sans: ['"Montserrat Variable"', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 24px 70px -35px rgba(25, 25, 23, 0.28)',
        card: '0 16px 50px -30px rgba(25, 25, 23, 0.22)',
      },
      backgroundImage: {
        'gold-line': 'linear-gradient(90deg, transparent, #B08D57, transparent)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s ease-out both',
      },
    },
  },
  plugins: [],
};
