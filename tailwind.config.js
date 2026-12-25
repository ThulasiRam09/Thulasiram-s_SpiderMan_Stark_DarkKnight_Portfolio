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
        gotham: {
          bg: '#080808',
          secondary: '#111111',
          card: '#171717',
          cardHover: '#1f1f1f',
          border: '#292929',
          borderHover: '#3d3d3d',
          muted: '#A1A1AA',
        },
        batman: {
          yellow: '#F5C518',
          gold: '#D4A900',
          amber: '#FBBF24',
          glow: 'rgba(245, 197, 24, 0.25)',
        },
        matrix: {
          green: '#00FF66',
          emerald: '#10B981',
          dark: '#030704',
          glow: 'rgba(0, 255, 102, 0.25)',
        },
        stark: {
          red: '#E62429',
          darkRed: '#B5121B',
          gold: '#D6A84F',
          cyan: '#00D9FF',
          blue: '#00A8FF',
          dark: '#05080D',
          navy: '#08121F',
          card: '#0B1322',
          border: '#1E2D4A',
          glowCyan: 'rgba(0, 217, 255, 0.35)',
          glowRed: 'rgba(230, 36, 41, 0.4)',
        },
        spidey: {
          bg: '#07090D',
          symbiote: '#050505',
          red: '#E32636',
          venom: '#8B0000',
          iron: '#B5121B',
          gold: '#D6A84F',
          cyan: '#00D9FF',
          silver: '#BFC7D5',
          white: '#F5F5F5',
          muted: '#A6A6B0',
        }
      },
      fontFamily: {
        heading: ['"Bebas Neue"', '"Oswald"', 'sans-serif'],
        oswald: ['"Oswald"', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Fira Code', 'Consolas', 'monospace']
      },
      animation: {
        'bat-pulse': 'batPulse 3s ease-in-out infinite',
        'bat-glow': 'batGlow 2.5s ease-in-out infinite',
        'radar-sweep': 'radarSweep 4s linear infinite',
        'scanline': 'scanline 8s linear infinite',
      },
      keyframes: {
        batPulse: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.85' },
          '50%': { transform: 'scale(1.06)', opacity: '1' },
        },
        batGlow: {
          '0%, 100%': { filter: 'drop-shadow(0 0 15px rgba(245, 197, 24, 0.4))' },
          '50%': { filter: 'drop-shadow(0 0 35px rgba(245, 197, 24, 0.8))' },
        },
        radarSweep: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        }
      }
    },
  },
  plugins: [],
}
