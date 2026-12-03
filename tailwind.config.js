/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#109E93',
        'primary-dark': '#0C817A',
        'primary-light': '#25C7B7',
        secondary: '#101D2D',
        accent: '#25C7B7',
        'accent-dark': '#109E93',
        indigo: {
          50: '#E5FAF7',
          100: '#C7F1EB',
          200: '#9DE5DC',
          300: '#71D8CC',
          400: '#48CBBD',
          500: '#25C7B7',
          600: '#109E93',
          700: '#0E817B',
          800: '#125F5C',
          900: '#123D42',
        },
      },
      fontFamily: {
        heading: ['Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(15, 23, 42, 0.06)',
        'card': '0 10px 30px -5px rgba(15, 23, 42, 0.08)',
        'card-hover': '0 20px 40px -10px rgba(79, 70, 229, 0.14)',
        'cta': '0 10px 25px -5px rgba(79, 70, 229, 0.35)',
      },
    },
  },
  plugins: [],
}
