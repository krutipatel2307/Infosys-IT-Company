/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#007CC3',
          'blue-bright': '#149EF0',
          'blue-glow': '#38BDF8',
          navy: '#071B3A',
          'navy-deep': '#040F24',
          'light-blue': '#EAF5FC',
          'dark-grey': '#252525',
          'soft-grey': '#F5F7FA',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(7, 27, 58, 0.08)',
        'glow-blue': '0 0 40px rgba(0, 124, 195, 0.35)',
        'card-hover': '0 24px 60px -12px rgba(7, 27, 58, 0.16)',
      },
      backgroundImage: {
        'grid-subtle': 'linear-gradient(to right, rgba(0, 124, 195, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 124, 195, 0.06) 1px, transparent 1px)',
        'grid-dark': 'linear-gradient(to right, rgba(56, 189, 248, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.07) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}
