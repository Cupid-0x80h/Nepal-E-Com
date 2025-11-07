/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef3f2',
          100: '#fee4e2',
          200: '#fececa',
          300: '#fda8a5',
          400: '#fb7673',
          500: '#f84744',
          600: '#e62926',
          700: '#c01f1c',
          800: '#9e1c1a',
          900: '#831d1b',
        },
        nepali: {
          red: '#DC143C',
          blue: '#003F87',
        },
      },
    },
  },
  plugins: [],
}

