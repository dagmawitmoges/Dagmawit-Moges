// brand / accent / pop colors come from CSS variables, so the theme can be switched at runtime (see src/data/themes.ts).
const family = (name) =>
  Object.fromEntries([200, 300, 400, 500, 600, 700].map((s) => [s, `rgb(var(--${name}-${s}) / <alpha-value>)`]));

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
      },
      colors: {
        brand: family('brand'),
        accent: family('accent'),
        pop: family('pop'),
        // Dark surfaces
        ink: {
          950: '#07070c',
          900: '#0b0b14',
          800: '#12121f',
          700: '#1c1c2e',
          600: '#2a2a40',
        },
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        spin_slow: {
          to: { transform: 'rotate(360deg)' },
        },
        word: {
          '0%': { opacity: '0', transform: 'translateY(60%)' },
          '15%, 85%': { opacity: '1', transform: 'translateY(0)' },
          '100%': { opacity: '0', transform: 'translateY(-60%)' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'spin-slow': 'spin_slow 8s linear infinite',
        word: 'word 2.6s ease-in-out both',
      },
    },
  },
  plugins: [],
};
