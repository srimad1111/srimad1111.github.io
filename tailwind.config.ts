import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Geist"', '"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        light: {
          bg: '#FFFFFF',
          surface: '#F7F7F7',
          text: '#171717',
          muted: '#737373',
          border: '#E5E5E5',
          accent: '#3B82F6',
        },
        dark: {
          bg: '#0A0A0A',
          surface: '#141414',
          text: '#F5F5F5',
          muted: '#A3A3A3',
          border: '#262626',
          accent: '#60A5FA',
        },
      },
    },
  },
  plugins: [],
};

export default config;
