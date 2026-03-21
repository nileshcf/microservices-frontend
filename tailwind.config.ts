import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        // Quirky geometric variable font — premium & unusual
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans:    ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        // Nike-inspired monochrome palette
        brand: {
          50:  '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#111111',
        },
        surface: {
          DEFAULT: '#ffffff',
          muted:   '#fafafa',
          subtle:  '#f5f5f5',
          border:  '#e5e5e5',
        },
        ink: {
          DEFAULT: '#111111',
          muted:   '#757575',
          subtle:  '#a3a3a3',
        },
        accent: {
          DEFAULT: '#FF3B30',
          hover:   '#E0342A',
          light:   '#FFF0EF',
        },
      },
      boxShadow: {
        'card':    '0 1px 3px 0 rgb(0 0 0 / 0.04), 0 4px 16px -4px rgb(0 0 0 / 0.08)',
        'card-lg': '0 4px 6px -1px rgb(0 0 0 / 0.05), 0 20px 50px -12px rgb(0 0 0 / 0.12)',
        'nav':     '0 1px 0 0 rgb(0 0 0 / 0.06)',
      },
      animation: {
        'fade-up':       'fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) both',
        'fade-in':       'fadeIn 0.5s ease both',
        'slide-in-left': 'slideInLeft 0.7s cubic-bezier(0.16,1,0.3,1) both',
        'slide-in-right':'slideInRight 0.7s cubic-bezier(0.16,1,0.3,1) both',
        'scale-up':      'scaleUp 0.4s cubic-bezier(0.16,1,0.3,1) both',
        'float':         'float 6s ease-in-out infinite',
        'shimmer':       'shimmer 1.6s linear infinite',
        'marquee':       'marquee 30s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInLeft: {
          '0%':   { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%':   { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleUp: {
          '0%':   { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition:  '200% 0' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      fontSize: {
        'hero':    ['clamp(3rem, 8vw, 7rem)', { lineHeight: '0.95', letterSpacing: '-0.03em', fontWeight: '700' }],
        'display': ['clamp(2rem, 5vw, 4rem)', { lineHeight: '1.05', letterSpacing: '-0.02em', fontWeight: '700' }],
        'title':   ['clamp(1.25rem, 3vw, 2rem)', { lineHeight: '1.15', letterSpacing: '-0.01em', fontWeight: '600' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
    },
  },
  plugins: [],
};

export default config;
