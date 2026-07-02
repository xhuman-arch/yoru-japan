import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Yoru Japan design tokens
        yoru: {
          black:    '#050508',
          charcoal: '#0d0d14',
          card:     '#111118',
          border:   '#1e1e2e',
          muted:    '#2a2a3e',

          // Neon accents
          blue:    '#4fc3f7',
          purple:  '#b388ff',
          pink:    '#f48fb1',
          cyan:    '#80deea',

          // Glow versions
          'blue-glow':   'rgba(79,195,247,0.15)',
          'purple-glow': 'rgba(179,136,255,0.15)',
          'pink-glow':   'rgba(244,143,177,0.15)',

          // Text
          'text-primary':   '#f0f0f8',
          'text-secondary': '#9999bb',
          'text-muted':     '#555570',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body:    ['var(--font-body)', 'sans-serif'],
        mono:    ['var(--font-mono)', 'monospace'],
        ja:      ['var(--font-ja)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':  'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'yoru-hero':       'linear-gradient(180deg, rgba(5,5,8,0) 0%, rgba(5,5,8,0.6) 60%, rgba(5,5,8,1) 100%)',
        'yoru-card':       'linear-gradient(135deg, rgba(30,30,46,0.8) 0%, rgba(13,13,20,0.9) 100%)',
      },
      boxShadow: {
        'neon-blue':   '0 0 20px rgba(79,195,247,0.3), 0 0 60px rgba(79,195,247,0.1)',
        'neon-purple': '0 0 20px rgba(179,136,255,0.3), 0 0 60px rgba(179,136,255,0.1)',
        'neon-pink':   '0 0 20px rgba(244,143,177,0.3), 0 0 60px rgba(244,143,177,0.1)',
        'card':        '0 4px 24px rgba(0,0,0,0.4), 0 1px 0 rgba(255,255,255,0.04) inset',
        'glass':       '0 8px 32px rgba(0,0,0,0.5), 0 1px 0 rgba(255,255,255,0.06) inset',
      },
      animation: {
        'float':        'float 6s ease-in-out infinite',
        'glow-pulse':   'glowPulse 3s ease-in-out infinite',
        'scan-line':    'scanLine 8s linear infinite',
        'fade-up':      'fadeUp 0.6s ease forwards',
        'counter':      'counter 2s ease-out forwards',
        'shimmer':      'shimmer 2s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%':      { opacity: '1' },
        },
        scanLine: {
          '0%':   { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [],
}

export default config
