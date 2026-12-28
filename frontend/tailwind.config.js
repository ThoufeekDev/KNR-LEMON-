/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#113826',
          50: '#F1F7F4',
          100: '#DCECE4',
          200: '#B8D9C9',
          300: '#8ABEA7',
          400: '#569B7F',
          500: '#2D6A4F',
          600: '#23553F',
          700: '#1B4432',
          800: '#113826',
          900: '#0C291B',
          950: '#071B11',
        },
        leaf: {
          DEFAULT: '#2D6A4F',
          light: '#40916C',
          soft: '#52B788',
          pale: '#D8F3DC',
        },
        lemon: {
          DEFAULT: '#F5CF40', // Sampled directly from official KNR logo
          bright: '#F9DC67',
          deep: '#D9AE14',
          soft: '#FEF7D6',
        },
        cream: {
          DEFAULT: '#FAF8F3',
          warm: '#F3EFE6',
          deep: '#E8E1D3',
        },
        charcoal: {
          DEFAULT: '#181E1A',
          soft: '#444F48',
          muted: '#66736A',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 20px 50px -20px rgba(17, 56, 38, 0.14)',
        'editorial-lg': '0 30px 70px -24px rgba(17, 56, 38, 0.24)',
        lemon: '0 14px 34px -10px rgba(245, 207, 64, 0.5)',
        card: '0 6px 28px -12px rgba(17, 56, 38, 0.1)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      animation: {
        marquee: 'marquee 34s linear infinite',
        'marquee-slow': 'marquee 48s linear infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'pulse-ring': 'pulseRing 2.4s cubic-bezier(0.215, 0.61, 0.355, 1) infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.92)', opacity: '0.7' },
          '70%': { transform: 'scale(1.48)', opacity: '0' },
          '100%': { transform: 'scale(1.48)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};
