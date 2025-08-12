const plugin = require('tailwindcss/plugin');
const colors = require('tailwindcss/colors');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: 'var(--font-open-sans)',
        title: 'var(--font-montserrat)'
      },
      backgroundImage: {
        'login-page': "url('/images/login-page-bg.jpg')"
      },
      backgroundColor: {
        primary: {
          light: colors.amber[100],
          DEFAULT: 'var(--color-primary)',
          dark: colors.amber[700]
        }
      },
      borderColor: {
        primary: {
          light: colors.amber[100],
          DEFAULT: 'var(--color-primary)',
          dark: colors.amber[700]
        }
      },
      keyframes: {
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 }
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' }
        },
        blink: {
          '0%': { opacity: 0.2 },
          '20%': { opacity: 1 },
          '100% ': { opacity: 0.2 }
        }
      },
      animation: {
        fadeIn: 'fadeIn .3s ease-in-out',
        carousel: 'marquee 60s linear infinite',
        blink: 'blink 1.4s both infinite',
        'highlight-flash': 'highlight-flash 1.5s ease-in-out infinite',
        'highlight-flash-success': 'highlight-flash-success 1.5s ease-in-out infinite'
      },
      gridTemplateColumns: {
        'variant-custom-layout': 'repeat(var(--grid-columns), minmax(0, 1fr)) 156px 112px',
        'related-custom-layout': '400px repeat(var(--grid-columns), minmax(0, 1fr)) 156px 112px'
      }
    }
  },
  future: {
    hoverOnlyWhenSupported: true
  },
  plugins: [
    require('@tailwindcss/container-queries'),
    require('@tailwindcss/typography'),
    plugin(({ matchUtilities, theme }) => {
      matchUtilities(
        {
          'animation-delay': (value) => {
            return {
              'animation-delay': value
            };
          }
        },
        {
          values: theme('transitionDelay')
        }
      );
    })
  ]
};
