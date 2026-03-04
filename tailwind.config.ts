import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './docs/**/*.html',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        pixel: ['var(--font-pixel)', 'system-ui'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        // PixelForge Pastello (Game Boy inspired)
        pixelforge: {
          // Primari - Pastello Soft
          lime: '#C4F0C8',      // Pastello verde soft
          lavender: '#D4B5E8',  // Pastello viola
          sky: '#B8E0F0',       // Pastello azzurro
          peach: '#F0D9C8',     // Pastello pesca
          mint: '#C8F0E0',      // Pastello verde menta
          
          // Scuri - Contrasto
          darkLime: '#6B9D77',
          darkLavender: '#8B6BA8',
          darkSky: '#6BA3C8',
          darkPeach: '#C89968',
          darkMint: '#6BA89F',
          
          // Neutri
          dark: '#2D2D3D',      // Background scuro
          light: '#F5F5F0',     // Background chiaro
          black: '#1A1A24',
          white: '#FFFBF5',
          
          // Accenti
          accent: '#FF6B9D',    // Rosa acceso
          warning: '#FFB347',   // Arancio
          success: '#7FD8B8',   // Verde
          error: '#FF6B6B',     // Rosso
        }
      },
      boxShadow: {
        // Retro-Future: ombra softa con glow
        px: '4px 4px 0px rgba(0,0,0,0.2)',
        'px-lg': '8px 8px 0px rgba(0,0,0,0.15)',
        'px-glow': '0 0 20px rgba(196, 240, 200, 0.4)',
        'px-glow-lavender': '0 0 20px rgba(212, 181, 232, 0.4)',
        'px-glow-sky': '0 0 20px rgba(184, 224, 240, 0.4)',
        'px-press': '2px 2px 0px rgba(0,0,0,0.3)',
      },
      borderRadius: {
        px: '8px',
        'px-sm': '4px',
        'px-lg': '12px',
      },
      borderWidth: {
        px: '2px',
      },
      fontSize: {
        xs: ['12px', { lineHeight: '16px' }],
        sm: ['14px', { lineHeight: '20px' }],
        base: ['16px', { lineHeight: '24px' }],
        lg: ['20px', { lineHeight: '28px' }],
        xl: ['24px', { lineHeight: '32px' }],
        '2xl': ['32px', { lineHeight: '40px' }],
      },
      spacing: {
        0: '0px',
        1: '4px',
        2: '8px',
        3: '12px',
        4: '16px',
        5: '20px',
        6: '24px',
        8: '32px',
        10: '40px',
        12: '48px',
        16: '64px',
        20: '80px',
      },
      opacity: {
        disabled: '0.5',
      },
      transitionDuration: {
        fast: '150ms',
        base: '200ms',
      },
      backdropBlur: {
        xs: '2px',
        sm: '4px',
      },
    },
  },
  plugins: [],
}

export default config
