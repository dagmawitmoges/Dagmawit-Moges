const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Montserrat', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        script: ['"Mrs Saint Delafield"', 'cursive'],
      },
      colors: {
        // Every colour is a CSS variable, so the palette can be switched at runtime.
        // Defaults live in src/index.css; the other palettes in src/data/palettes.ts.
        cocoa: { DEFAULT: v('cocoa'), light: v('cocoa-light'), dark: v('cocoa-dark') },
        flame: { DEFAULT: v('flame'), dark: v('flame-dark') },
        butter: { DEFAULT: v('butter'), light: v('butter-light') },
        cream: v('cream'),
        ink: v('ink'), // accent colour that stays readable on butter / cream
        onflame: v('onflame'), // text placed on top of the accent colour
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
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-out both',
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
};
