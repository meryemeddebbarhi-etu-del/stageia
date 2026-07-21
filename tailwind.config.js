/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#EEF3FF',
          100: '#DCE7FF',
          200: '#B9CFFF',
          300: '#8FB0FF',
          400: '#5C87F5',
          500: '#3763E8',
          600: '#2748D6',
          700: '#1E3AB8',
          800: '#1A2F92',
          900: '#0B1F4D',
        },
        accent: {
          teal: '#06B6D4',
          amber: '#D97706',
          rose: '#E11D48',
        },
        ink: '#0F172A',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 10px -2px rgba(15, 23, 42, 0.06), 0 8px 24px -8px rgba(30, 58, 184, 0.10)',
        card: '0 1px 2px rgba(15,23,42,0.04), 0 12px 28px -12px rgba(30,58,184,0.14)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      keyframes: {
        pulseRing: {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '70%': { transform: 'scale(1.6)', opacity: '0' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        pulseRing: 'pulseRing 2.2s cubic-bezier(0.4,0,0.6,1) infinite',
        fadeUp: 'fadeUp 0.4s ease-out both',
      },
    },
  },
  plugins: [],
}
