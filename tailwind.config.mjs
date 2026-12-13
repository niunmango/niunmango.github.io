import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        paper: {
          bg: '#FDFCFA',
          surface: '#F7F5F0',
          border: '#DDD8CE',
          ink: '#1C1917',
          muted: '#57534E',
        },
        oxford: {
          DEFAULT: '#1B365D',
          dark: '#102442',
          light: '#8BB4E7',
        },
        brand: {
          50: '#F4F6FA',
          100: '#E5EAF3',
          200: '#CBD6E6',
          300: '#8BB4E7',
          400: '#5C85B8',
          500: '#2E5283',
          600: '#1B365D',
          700: '#162C4D',
          800: '#102442',
          900: '#0B192E',
          950: '#060F1C',
        },
        accent: {
          50: '#F5F5F4',
          100: '#E7E5E4',
          200: '#D6D3D1',
          300: '#A8A29E',
          400: '#78716C',
          500: '#57534E',
          600: '#44403C',
          700: '#292524',
          800: '#1C1917',
          900: '#141517',
        },
      },
      fontFamily: {
        serif: ['"Source Serif 4"', 'Georgia', 'Cambria', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', '"Fira Code"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [typography],
};
