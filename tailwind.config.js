/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        swiggy: {
          50: '#FFF7F0',
          100: '#FFECDB',
          200: '#FFD5B3',
          300: '#FFB57A',
          400: '#FF933D',
          500: '#FC8019',
          600: '#E56D0A',
          700: '#C05408',
          800: '#9A430D',
          900: '#7C380E',
        },
        charcoal: {
          50: '#F7F7FA',
          100: '#ECEEF2',
          200: '#D8DCE5',
          300: '#B5BCCA',
          400: '#8C95A8',
          500: '#686B78',
          600: '#494C5C',
          700: '#353848',
          800: '#282C3F',
          900: '#1A1C26',
          950: '#111218',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(17, 18, 24, 0.04), 0 8px 24px -12px rgba(17, 18, 24, 0.08)',
        'card-hover': '0 4px 12px rgba(17, 18, 24, 0.06), 0 18px 36px -14px rgba(252, 128, 25, 0.16)',
        glow: '0 10px 30px -10px rgba(252, 128, 25, 0.45)',
        glass: '0 8px 32px rgba(17, 18, 24, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 0.35s ease-out',
        'slide-up': 'slideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        'pulse-soft': 'pulseSoft 2.4s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.65' },
        },
      },
    },
  },
  plugins: [],
};
