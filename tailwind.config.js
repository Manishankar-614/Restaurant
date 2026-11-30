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
        obsidian: '#070606',
        charcoal: '#121010',
        surface: '#1b1715',
        bone: '#FAF6F0',
        muted: '#a4988a',
        champagne: '#d4af37',
        goldLight: '#f3d999',
        moltenGold: '#d4af37',
        emberOrange: '#ff5a1f',
      },
      fontFamily: {
        editorial: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        cinzel: ['"Cinzel"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        ember: '0 0 40px -10px rgba(212, 175, 55, 0.45)',
        fire: '0 0 60px -10px rgba(255, 90, 31, 0.58)',
      },
      animation: {
        'flame-pulse': 'flamePulse 2s ease-in-out infinite',
        'marquee-scroll': 'marquee 35s linear infinite',
      },
      keyframes: {
        flamePulse: {
          '0%, 100%': { transform: 'scale(1)', filter: 'drop-shadow(0 0 12px rgba(229, 169, 60, 0.65))' },
          '50%': { transform: 'scale(1.08)', filter: 'drop-shadow(0 0 28px rgba(255, 90, 31, 0.95))' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
