/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette
        cream: {
          50: '#FDFAF5',
          100: '#FAF5EC',
          200: '#F5ECD6',
          300: '#EFE0BE',
          400: '#E8D4A6',
          500: '#DFC58E',
        },
        gold: {
          50: '#FBF6E9',
          100: '#F5E9C6',
          200: '#EDD28E',
          300: '#E2BB5C',
          400: '#D4A017',
          500: '#B8860B',
          600: '#9C6F0A',
          700: '#7D5808',
          800: '#5E4206',
          900: '#3F2D04',
        },
        champagne: {
          DEFAULT: '#F7E7CE',
          light: '#FBF3E6',
          dark: '#EDD5A3',
        },
        mink: {
          DEFAULT: '#8B7355',
          light: '#A08B6E',
          dark: '#6B5740',
        },
        blush: {
          DEFAULT: '#E8C5B0',
          light: '#F5E0D3',
          dark: '#D4A882',
        },
        ivory: '#FFFFF0',
        pearl: '#F8F6F0',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        body: ['Jost', 'system-ui', 'sans-serif'],
        script: ['Great Vibes', 'cursive'],
        mono: ['DM Mono', 'monospace'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #E2BB5C 0%, #B8860B 50%, #E2BB5C 100%)',
        'cream-gradient': 'linear-gradient(180deg, #FAF5EC 0%, #F5ECD6 100%)',
        'luxury-gradient': 'linear-gradient(135deg, #FAF5EC 0%, #EDD28E 50%, #FAF5EC 100%)',
        'hero-gradient': 'linear-gradient(180deg, rgba(250,245,236,0) 0%, rgba(250,245,236,0.8) 100%)',
      },
      boxShadow: {
        'luxury': '0 4px 30px rgba(180, 134, 11, 0.15)',
        'luxury-lg': '0 8px 60px rgba(180, 134, 11, 0.2)',
        'card': '0 2px 20px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 8px 40px rgba(0, 0, 0, 0.12)',
        'gold': '0 4px 20px rgba(226, 187, 92, 0.4)',
        'inner-gold': 'inset 0 0 0 1px rgba(226, 187, 92, 0.3)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      animation: {
        'shimmer': 'shimmer 2s linear infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-in-right': 'slideInRight 0.4s ease-out',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(226, 187, 92, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(226, 187, 92, 0.6)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
};
