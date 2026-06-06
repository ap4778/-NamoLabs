/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas:      '#FAF5EF',
        ink:         '#1C1C1C',
        lime:        '#8FD400',
        'lime-dark': '#6FB300',
        surface: {
          ground:  '#FAF5EF',
          raised:  '#F0EAE1',
          card:    '#FFFFFF',
          dark:    '#1C1C1C',
          deep:    '#0F0F0F',
        },
        accent: {
          lime:    '#8FD400',
          violet:  '#9D95FF',
          aqua:    '#00BAE2',
          orange:  '#FF8709',
          pink:    '#FF6BDF',
        },
        neutral: {
          900: '#1C1C1C',
          700: '#3A3A3A',
          500: '#6B6B6B',
          300: '#C0B9B0',
          50:  '#FAF5EF',
        },
        status: {
          success: '#1DC479',
          warning: '#FF8709',
          error:   '#EB3131',
        },
      },
      fontFamily: {
        heading: ['Bricolage Grotesque', 'sans-serif'],
        mono:    ['JetBrains Mono', 'monospace'],
        body:    ['Manrope', 'sans-serif'],
      },
      letterSpacing: {
        'display':    '-0.04em',
        'heading':    '-0.03em',
        'heading-sm': '-0.012em',
        'label':      '0.08em',
        'subhead':    '0.04em',
      },
      lineHeight: {
        'display': '0.90',
        'h1':      '0.92',
        'h2':      '1.05',
        'h3':      '1.15',
      },
      borderRadius: {
        DEFAULT: '0px',
        none:    '0px',
        sm:      '4px',
        pill:    '100px',
      },
      boxShadow: {
        none: 'none',
      },
      maxWidth: {
        page: '1280px',
      },
    },
  },
  plugins: [],
}
