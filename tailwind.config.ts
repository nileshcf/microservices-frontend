import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        // Display: elegant serif for headings
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        // Body: clean, highly legible sans
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        // Mono: for tokens / debug
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        // Rich navy-slate palette — professional & trustworthy
        brand: {
          50:  '#f0f4ff',
          100: '#e0e9ff',
          200: '#c7d7fe',
          300: '#a5b9fc',
          400: '#8191f8',
          500: '#6366f1',  // primary accent
          600: '#4f46e5',
          700: '#3d35d0',
          800: '#2e27a8',
          900: '#1e1a7a',
          950: '#120f52',
        },
        surface: {
          DEFAULT: '#ffffff',
          muted:   '#f8f9fc',
          border:  '#e4e7ef',
        },
        ink: {
          DEFAULT: '#0f172a',
          muted:   '#475569',
          subtle:  '#94a3b8',
        },
      },
      boxShadow: {
        'card':    '0 1px 3px 0 rgb(0 0 0 / 0.08), 0 8px 40px -8px rgb(0 0 0 / 0.12)',
        'card-lg': '0 4px 6px -1px rgb(0 0 0 / 0.08), 0 24px 64px -16px rgb(0 0 0 / 0.18)',
        'glow':    '0 0 0 3px rgb(99 102 241 / 0.25)',
      },
      animation: {
        'fade-up':      'fadeUp 0.5s ease both',
        'fade-in':      'fadeIn 0.4s ease both',
        'shimmer':      'shimmer 1.6s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition:  '200% 0' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
