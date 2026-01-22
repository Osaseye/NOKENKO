/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{html,js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1F3A8A',      // Deep Blue
        secondary: '#2DD4BF',    // Teal/Aqua
        accent: '#22C55E',       // Soft Green
        background: '#F8FAFC',   // White/Light Gray
        text: '#111827',         // Dark Gray/Charcoal
        // Health status colors
        'health-normal': '#22C55E',
        'health-attention': '#F59E0B',
        'health-critical': '#DC2626',
        'health-nodata': '#9CA3AF',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

