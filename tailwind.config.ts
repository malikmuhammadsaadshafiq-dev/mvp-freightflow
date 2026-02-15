import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'bg-base': '#0d1117',
        'bg-raised': '#161b22',
        'bg-overlay': '#21262d',
        'bg-hover': '#1c2128',
        'bg-active': '#2d333b',
        'text-primary': '#c9d1d9',
        'text-secondary': '#8b949e',
        'text-tertiary': '#6e7681',
        'border-default': '#30363d',
        'border-strong': '#8b949e',
        'accent': '#3fb950',
        'accent-hover': '#2ea043',
        'error': '#e5484d',
        'warning': '#f0a000',
        'success': '#30a46c',
      },
      fontFamily: {
        mono: ['var(--font-fira-code)', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 150ms ease-out',
        'slide-up': 'slideUp 200ms cubic-bezier(0.16, 1, 0.3, 1)',
        'shimmer': 'shimmer 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
export default config