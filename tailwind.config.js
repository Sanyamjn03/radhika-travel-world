/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF8F4',
        cream: '#F4EFE5',
        champagne: '#EFE6D2',
        sand: '#E2D4B7',
        gold: {
          50: '#FCF9F0',
          100: '#F6EED5',
          200: '#EBD9A3',
          300: '#DFC16E',
          400: '#D4AC46',
          500: '#C59A3D',
          600: '#A77D26',
          700: '#845F1A',
          800: '#644715',
          900: '#493310',
        },
        noir: {
          950: '#0D0C0B',
          900: '#141311',
          800: '#1F1D19',
          700: '#2E2A24',
          600: '#474137',
          500: '#6B6253',
          400: '#8E8473',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 14px 36px -12px rgba(197, 154, 61, 0.35)',
        soft: '0 16px 48px -20px rgba(20, 19, 17, 0.14)',
        elevated: '0 24px 64px -24px rgba(20, 19, 17, 0.22)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #DFBE67 0%, #C59A3D 52%, #A67B24 100%)',
        'gold-text': 'linear-gradient(120deg, #E5C774 0%, #C59A3D 50%, #9E731D 100%)',
      },
    },
  },
  plugins: [],
};
