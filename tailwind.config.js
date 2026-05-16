/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#8b3a4a',
          secondary: '#f8e8ec',
          accent: '#c89b3c',
        },
        bgMain: '#fff8fa',
        bgCard: '#ffffff',
        textPrimary: '#2b2b2b',
        textSecondary: '#5c2d36',
        borderPrimary: '#d8b6bd',
        borderFocus: '#c89b3c',
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
      },
    },
  },
  plugins: [],
}

