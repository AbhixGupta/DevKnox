/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        // Devknox Brand Colors
        'devknox': {
          'deep-space': '#0A0E27',
          'dark-card': '#12162E',
          'border': '#1E2447',
          'electric-cyan': '#00D9FF',
          'neon-purple': '#A78BFA',
          'soft-gray': '#8B92A8',
          'success-green': '#10B981',
          'warning-orange': '#F59E0B',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Poppins', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(rgba(18,22,46,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(18,22,46,0.5) 1px, transparent 1px)',
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(0, 217, 255, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(0, 217, 255, 0.6)' },
        }
      },
      boxShadow: {
        'glow-cyan': '0 0 40px rgba(0, 217, 255, 0.5)',
        'glow-purple': '0 0 40px rgba(167, 139, 250, 0.5)',
        'card': '0 0 60px rgba(0, 217, 255, 0.15)',
      }
    },
  },
  plugins: [],
}
