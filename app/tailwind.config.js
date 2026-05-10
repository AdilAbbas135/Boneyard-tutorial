/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f6f7f9',
          100: '#eceef2',
          200: '#d5dae3',
          300: '#aeb6c4',
          400: '#7e8a9e',
          500: '#5b6678',
          600: '#454e5d',
          700: '#363c48',
          800: '#23272f',
          900: '#15181d',
          950: '#0b0d11',
        },
        accent: {
          DEFAULT: '#7c5cff',
          soft: '#a594ff',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,18,25,0.04), 0 8px 24px -12px rgba(15,18,25,0.08)',
      },
    },
  },
  plugins: [],
}
