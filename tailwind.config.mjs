/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F7F4EE',
        paperDeep: '#EFEAE0',
        ink: '#141920',
        hull: '#0E141B',
        muted: '#6E6863',
        rule: '#E3DED3',
        brass: '#8C6A3B',
        oak: '#B08A5B',
      },
      fontFamily: {
        display: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
        sans: ['"Instrument Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(3.5rem, 9vw, 8rem)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.5rem, 6vw, 5rem)', { lineHeight: '1', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(1.75rem, 3vw, 2.75rem)', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
      },
      letterSpacing: {
        'dateline': '0.18em',
      },
      maxWidth: {
        prose: '38rem',
        wide: '72rem',
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            '--tw-prose-body': theme('colors.ink'),
            '--tw-prose-headings': theme('colors.ink'),
            '--tw-prose-links': theme('colors.brass'),
            '--tw-prose-quotes': theme('colors.ink'),
            '--tw-prose-bullets': theme('colors.muted'),
            fontFamily: theme('fontFamily.sans').join(', '),
            fontSize: '1.0625rem',
            lineHeight: '1.75',
            h1: { fontFamily: theme('fontFamily.display').join(', '), fontWeight: 400 },
            h2: { fontFamily: theme('fontFamily.display').join(', '), fontWeight: 400, letterSpacing: '-0.01em' },
            h3: { fontFamily: theme('fontFamily.display').join(', '), fontWeight: 400 },
            blockquote: {
              fontFamily: theme('fontFamily.display').join(', '),
              fontStyle: 'italic',
              fontWeight: 300,
              fontSize: '1.375rem',
              borderLeftColor: theme('colors.brass'),
            },
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
