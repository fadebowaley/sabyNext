import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        primary: '#2f6bff',
        primaryHover: '#2558d6',
        text: '#0b1a2b',
        textWhite: '#ffffff',
        textLight: '#6fa7ff',
        mainGreen: "#0b1a2b",
      },
      fontSize: {
        // Display (Hero H1): 56px desktop, 40px mobile
        display: [
          '56px',
          {
            lineHeight: '1.05',
            letterSpacing: '-0.02em',
            fontWeight: '900',
          },
        ],
        // H2 (Section headings): 40px desktop, 32px mobile
        'h2': [
          '40px',
          {
            lineHeight: '1.10',
            letterSpacing: '-0.02em',
            fontWeight: '800',
          },
        ],
        // H3 (Card titles): 24px desktop, 22px mobile
        'h3': [
          '24px',
          {
            lineHeight: '1.25',
            letterSpacing: '-0.01em',
            fontWeight: '700',
          },
        ],
        // Body (Paragraph): 18px desktop, 16px mobile
        'body': [
          '18px',
          {
            lineHeight: '1.60',
          },
        ],
        // Body Small: 16px
        'body-sm': [
          '16px',
          {
            lineHeight: '1.60',
          },
        ],
        // Meta: 14px
        'meta': [
          '14px',
          {
            lineHeight: '1.40',
          },
        ],
      },
    },
  },
  plugins: [],
};

export default config;
