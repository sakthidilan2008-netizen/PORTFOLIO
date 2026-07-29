/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0A0B10',
          900: '#0F1119',
          850: '#12141D',
          800: '#171A24',
          700: '#232734',
          600: '#343A4A',
        },
        paper: {
          50: '#FAFAF9',
          100: '#F3F3F1',
          200: '#E7E7E3',
        },
        accent: {
          DEFAULT: '#5B5FEF',
          light: '#7B7FF5',
          dim: '#4247C4',
        },
        signal: {
          DEFAULT: '#2FD9C6',
          dim: '#22A99A',
        },
        muted: {
          dark: '#8A8FA3',
          light: '#5A5F6E',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-dark':
          'linear-gradient(rgba(91,95,239,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(91,95,239,0.06) 1px, transparent 1px)',
        'grid-light':
          'linear-gradient(rgba(91,95,239,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(91,95,239,0.08) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '48px 48px',
      },
      animation: {
        blink: 'blink 1s steps(1) infinite',
        'fade-up': 'fadeUp 0.7s ease forwards',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: 1 },
          '50%, 100%': { opacity: 0 },
        },
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
