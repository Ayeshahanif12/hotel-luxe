/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        midnight: {
          50: '#e6e9ed',
          100: '#c1c9d4',
          200: '#9ba7b9',
          300: '#74859e',
          400: '#566d8a',
          500: '#385577',
          600: '#2f4a6a',
          700: '#243d59',
          800: '#1a3049',
          900: '#0d1d2f',
          950: '#070f19',
        },
        gold: {
          50: '#fef9f0',
          100: '#fcf0d9',
          200: '#f9e5b8',
          300: '#f6d995',
          400: '#f3cd72',
          500: '#d4a650',
          600: '#b88d42',
          700: '#9c7434',
          800: '#805b26',
          900: '#5e4119',
        },
        sand: {
          50: '#faf9f7',
          100: '#f3f1ed',
          200: '#e8e4dc',
          300: '#ddd7cb',
          400: '#d2c9ba',
          500: '#b8ad9c',
          600: '#9e9484',
          700: '#847a6c',
          800: '#6a6154',
          900: '#50483c',
        },
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'scale-in': 'scaleIn 0.5s ease-out forwards',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
    },
  },
  plugins: [],
}
