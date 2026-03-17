import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        mint: '#ccf8e4',
        dark: '#08231d',
        pink: '#ed67bd',
        green: '#74e7ac'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        card: '0 8px 24px rgba(8,35,29,0.08)'
      }
    }
  },
  plugins: []
};

export default config;
