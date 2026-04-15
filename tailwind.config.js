/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        'golf-green': '#2d5016',
        'golf-light': '#90ee90',
        'golf-dark': '#1a3d0a',
      }
    },
  },
  plugins: [],
}
