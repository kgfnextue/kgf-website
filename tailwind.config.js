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
        primary: '#5B2EFF',
        'primary-dark': '#4520CC',
        'primary-light': '#7B5EFF',
        secondary: '#111827',
        accent: '#00D4FF',
        'accent-dark': '#00A8CC',
        glass: 'rgba(255,255,255,0.08)',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0a0118 0%, #111827 50%, #0d1f3c 100%)',
        'purple-glow': 'radial-gradient(ellipse at center, #5B2EFF33 0%, transparent 70%)',
        'card-glass': 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'gradient-x': 'gradientX 8s ease infinite',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'spin-slow': 'spin 20s linear infinite',
        'ping-slow': 'ping 3s cubic-bezier(0, 0, 0.2, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        gradientX: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'glow-purple': '0 0 40px rgba(91,46,255,0.4)',
        'glow-cyan': '0 0 40px rgba(0,212,255,0.4)',
        'glass': '0 8px 32px rgba(0,0,0,0.3)',
        'card-hover': '0 20px 60px rgba(91,46,255,0.3)',
      },
    },
  },
  plugins: [],
}
