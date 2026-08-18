/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Fraunces"', 'Georgia', 'serif'],
      },
      colors: {
        navy: {
          50: '#f0f4f9',
          100: '#dbe5f0',
          200: '#bccce0',
          300: '#8ea7c4',
          400: '#5a7ba3',
          500: '#3a5d85',
          600: '#2b466b',
          700: '#1f3554',
          800: '#162740',
          900: '#0e1c30',
          950: '#08121f',
        },
        charcoal: {
          50: '#f6f6f5',
          100: '#e8e8e6',
          200: '#d1d1cd',
          300: '#b0b0a9',
          400: '#8a8a80',
          500: '#6b6b60',
          600: '#52524a',
          700: '#3f3f39',
          800: '#2a2a26',
          900: '#1c1c19',
          950: '#0f0f0d',
        },
        accent: {
          50: '#fff8eb',
          100: '#ffeac9',
          200: '#ffd38e',
          300: '#ffb74a',
          400: '#ff9d1f',
          500: '#f57c00',
          600: '#d65d00',
          700: '#a84304',
          800: '#86360a',
          900: '#6e2d0a',
        },
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.92)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fade-in 0.8s ease forwards',
        'scale-in': 'scale-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
};
