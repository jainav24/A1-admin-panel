/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#0A0A1A',
        'bg-surface': '#12121E',
        'accent': '#D4AF37',
        'accent-hover': '#E5C549',
        'text-primary': '#FFFFFF',
        'text-secondary': 'rgba(255, 255, 255, 0.6)',
        'border-subtle': 'rgba(255, 255, 255, 0.08)',
        'danger': '#FF6B6B',
        'success': '#4CAF50',
      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
      },
      backdropBlur: {
        'md': '12px',
      }
    },
  },
  plugins: [],
}
