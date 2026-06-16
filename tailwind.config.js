/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // All colors reference CSS variables set per-theme on <html data-theme="...">
        'bg-primary':    'var(--bg-primary)',
        'bg-secondary':  'var(--bg-secondary)',
        'bg-card':       'var(--bg-card)',
        'text-primary':  'var(--text-primary)',
        'text-secondary':'var(--text-secondary)',
        'accent':        'var(--accent)',
        'accent-hover':  'var(--accent-hover)',
        'border-theme':  'var(--border)',
        'sidebar-bg':    'var(--sidebar-bg)',
      },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition:  '200% 0' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.2', transform: 'scale(0.8)' },
          '50%':      { opacity: '1',   transform: 'scale(1.2)' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.6s linear infinite',
        twinkle: 'twinkle 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

