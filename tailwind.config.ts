import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        carnaval: {
          fundo: '#0a0a0a',
          card: '#171717',
          borda: '#262626',
          dourado: '#D4AF37',
          verde: '#00A650',
          rosa: '#FF1493',
          vermelho: '#E51C44',
          azul: '#1E3A8A',
        }
      },
      fontFamily: {
        sans: ['var(--font-poppins)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-carnaval': 'linear-gradient(to right, #D4AF37, #FF1493, #00A650)',
      },
      keyframes: {
        brilho: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        }
      },
      animation: {
        brilho: 'brilho 2s ease-in-out infinite',
      }
    },
  },
  plugins: [],
};
export default config;