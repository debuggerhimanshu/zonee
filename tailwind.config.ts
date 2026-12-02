import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: { paper: '#F5F1E8', ink: '#0E0E10', charcoal: '#15594D', lime: '#86D400', coral: '#EE2349', sun: '#F6B52A' },
      fontFamily: { display: ['Space Grotesk', 'Arial', 'sans-serif'], body: ['DM Sans', 'Arial', 'sans-serif'] },
      borderRadius: { zonee: '28px' },
    },
  },
  plugins: [],
};
export default config;
