export default {
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue',
  ],
  theme: {
    extend: {
      colors: {
        blush: {
          50:  '#fff7f8',
          100: '#ffeaee',
          200: '#fed5de',
          300: '#fbb4c4',
          400: '#f58aa4',
          500: '#e8607f',
          600: '#cf4466',
        },
        ink: '#2b2024',
        sand: '#faf5f3',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        display: ['"Fraunces"', 'Georgia', 'serif'],
      },
      borderRadius: { '4xl': '2rem' },
    },
  },
  plugins: [],
}