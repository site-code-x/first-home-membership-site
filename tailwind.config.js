/** @type {import('tailwindcss').Config} */
module.exports = {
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
