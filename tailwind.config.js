/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          gold: {
            light: '#F3E5AB',
            DEFAULT: '#D4AF37', // Metallic Gold
            dark: '#AA7C11',
          },
          bronze: '#CD7F32',
          black: {
            DEFAULT: '#0A0A0A',
            deep: '#030303',
            card: 'rgba(20, 20, 20, 0.6)',
          },
          gray: {
            light: '#A0A0A0',
            DEFAULT: '#1E1E1E',
            dark: '#121212',
          }
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Montserrat"', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'luxury-glow': '0 0 15px rgba(212, 175, 55, 0.15)',
        'luxury-glow-lg': '0 0 25px rgba(212, 175, 55, 0.25)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
