/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          950: 'var(--comic-bg-card)',     // Card backgrounds (Cool Slate / Pure White)
          900: 'var(--comic-bg-page)',     // Page backgrounds (Deep Charcoal / Off-white)
          850: 'var(--comic-bg-card-hover)',// Hover card bg
          800: 'var(--comic-border)',      // Borders (Cool slate opacity)
          700: 'var(--comic-border)',      // Borders (Cool slate opacity)
          100: 'var(--comic-text-primary)', // Primary Text (Off-white / Deep Charcoal)
          200: 'var(--comic-text-primary)', // Primary Text (Off-white / Deep Charcoal)
          300: 'var(--comic-text-secondary)',// Secondary Text
          400: 'var(--comic-text-secondary)',// Secondary Text
          500: 'var(--comic-text-secondary)',// Secondary Text
        },
        yellow: {
          400: 'var(--comic-red)',         // Comic Book Red Accent
          500: 'var(--comic-muted-red)',   // Hover Muted Red Accent
        },
        orange: {
          500: 'var(--comic-muted-red)',   // Muted Red
          600: 'var(--comic-muted-red)',   // Muted Red
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
