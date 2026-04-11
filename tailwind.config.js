/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        bg: '#FAF7F2',
        sand: '#F3EEE6',
        stone: '#F6F1EA',
        surface: '#FFFFFF',
        ink: '#2F2A24',
        muted: '#6E665D',
        accent: '#6F7F67',
        accentDark: '#55634E',
        line: '#E4DDD2',
      },
      boxShadow: {
        card: '0 12px 30px -20px rgba(47, 42, 36, 0.32)',
        soft: '0 8px 24px -16px rgba(47, 42, 36, 0.24)',
      },
      borderRadius: {
        xl2: '1.25rem',
        xl3: '1.5rem',
      },
      fontSize: {
        hero: ['clamp(2.3rem,5.5vw,4.6rem)', { lineHeight: '1.04', letterSpacing: '-0.02em' }],
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#F7F6F2',
        surface: '#FFFFFF',
        ink: '#2F2D2A',
        muted: '#6B665D',
        line: '#E5E2DB',
        sage: '#687B69',
        sageSoft: '#E7EEE7',
      },
      boxShadow: {
        card: '0 10px 30px -18px rgba(44, 43, 40, 0.25)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
};
