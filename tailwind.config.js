/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
        mono:    ['Space Grotesk', 'monospace'],
      },
      colors: {
        teal: {
          50:  '#f0fdfd',
          100: '#ccfbfb',
          200: '#99f6f6',
          300: '#5eecef',
          400: '#26d6db',
          500: '#0A9396',
          600: '#097a7d',
          700: '#005F73',
          800: '#004a59',
          900: '#003D47',
          950: '#001f26',
        },
        brand: {
          orange: '#EE9B00',
          teal:   '#0A9396',
          deep:   '#005F73',
          light:  '#E0FBFC',
          dark:   '#003D47',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-dark': 'radial-gradient(ellipse 80% 60% at 20% 40%, rgba(10,147,150,0.18) 0%, transparent 60%), radial-gradient(ellipse 60% 80% at 80% 70%, rgba(0,95,115,0.15) 0%, transparent 60%), linear-gradient(135deg, #050F12 0%, #0B1E24 50%, #0F2832 100%)',
        'hero-light': 'radial-gradient(ellipse 80% 60% at 20% 40%, rgba(10,147,150,0.10) 0%, transparent 60%), radial-gradient(ellipse 60% 80% at 80% 70%, rgba(0,95,115,0.08) 0%, transparent 60%), linear-gradient(135deg, #f0fdfd 0%, #e0fbfc 50%, #ccfbfb 100%)',
        'teal-gradient': 'linear-gradient(135deg, #0A9396, #005F73)',
        'orange-gradient': 'linear-gradient(135deg, #EE9B00, #CA8500)',
        'card-dark': 'linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))',
        'card-light': 'linear-gradient(135deg, rgba(255,255,255,0.9), rgba(255,255,255,0.7))',
      },
      boxShadow: {
        'teal':   '0 8px 32px rgba(10,147,150,0.3)',
        'teal-lg': '0 20px 60px rgba(10,147,150,0.4)',
        'orange': '0 8px 32px rgba(238,155,0,0.3)',
        'glow':   '0 0 40px rgba(10,147,150,0.25)',
        'card-hover': '0 20px 60px rgba(0,0,0,0.3)',
      },
      animation: {
        'float':         'float 6s ease-in-out infinite',
        'pulse-slow':    'pulse 3s ease-in-out infinite',
        'spin-slow':     'spin 12s linear infinite',
        'fade-in-up':    'fadeInUp 0.6s ease both',
        'fade-in-down':  'fadeInDown 0.6s ease both',
        'slide-in-left': 'slideInLeft 0.6s ease both',
        'shimmer':       'shimmer 2s linear infinite',
        'count-up':      'countUp 1s ease both',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          from: { opacity: '0', transform: 'translateY(-24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          from: { opacity: '0', transform: 'translateX(-24px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
    },
  },
  plugins: [],
}
