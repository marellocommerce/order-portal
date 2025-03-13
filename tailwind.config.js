const plugin = require('tailwindcss/plugin');
const colors = require('tailwindcss/colors');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-geist-sans)']
      },
      backgroundImage: {
        'login-page': "url('/images/login-page-bg.jpg')"
      },
      backgroundColor: {
        primary: {
          light: colors.amber[100],
          DEFAULT: colors.amber[500],
          dark: colors.amber[700]
        },
        secondary: 'var(--geist-foreground)',
        tertiary: 'var(--geist-selection)',
        inverse: 'var(--geist-foreground)',
        link: 'var(--geist-selection)',
        'link-hover': 'var(--geist-selection)',
        'link-visited': 'var(--geist-selection)'
      },
      borderColor: {
        primary: {
          light: colors.amber[100],
          DEFAULT: colors.amber[500],
          dark: colors.amber[700]
        },
        secondary: 'var(--geist-foreground)',
        tertiary: 'var(--geist-selection)',
        inverse: 'var(--geist-foreground)',
        link: 'var(--geist-selection)',
        'link-hover': 'var(--geist-selection)',
        'link-visited': 'var(--geist-selection)'
      },
      textColor: {
        primary: 'var(--geist-foreground)',
        secondary: 'var(--geist-secondary)',
        tertiary: 'var(--geist-muted)',
        inverse: 'var(--geist-background)',
        link: 'var(--geist-link-color)',
        'link-hover': 'var(--geist-link-hover-color)',
        'link-visited': 'var(--geist-link-visited-color)',
        'link-active': 'var(--geist-link-active-color)',
        'link-inactive': 'var(--geist-link-inactive-color)',
        'link-hover-underline': 'var(--geist-link-hover-underline)',
        'link-visited-underline': 'var(--geist-link-visited-underline)',
        'link-active-underline': 'var(--geist-link-active-underline)',
        'link-inactive-underline': 'var(--geist-link-inactive-underline)'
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
        blink: 'blink 1.4s both infinite'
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
