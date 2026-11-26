/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F9F6E8',
        rose: '#D68C9A',
        roseDeep: '#C2707F',
        roseSoft: '#F0D4D8',
        roseMuted: '#C98A96',
        sage: '#9DA376',
        sageDark: '#7A8055',
        cocoa: '#6B5E52',
      },
    },
  },
  plugins: [],
}