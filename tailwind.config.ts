import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#0D1B12',
        primary: '#1B3523',
        olive: '#617A35',
        leaf: '#7E963F',
        wood: '#7A4D2B',
        'wood-light': '#B17A47',
        gold: '#C49A5A',
        cream: '#EFE5CF',
        'warm-white': '#F8F5ED',
        'text-dark': '#F1E7D2',
      },
      fontFamily: {
        serif: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '1280px',
      },
      letterSpacing: {
        widest2: '0.22em',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        leafSway: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.9s cubic-bezier(0.22,1,0.36,1) forwards',
        leafSway: 'leafSway 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
