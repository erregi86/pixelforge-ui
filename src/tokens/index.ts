// PixelForge UI - Design Tokens
// Pastello Game Boy inspired + Retro-future aesthetic

export const colors = {
  primary: {
    lime: '#C4F0C8',
    lavender: '#D4B5E8',
    sky: '#B8E0F0',
    peach: '#F0D9C8',
    mint: '#C8F0E0',
  },
  dark: {
    lime: '#6B9D77',
    lavender: '#8B6BA8',
    sky: '#6BA3C8',
    peach: '#C89968',
    mint: '#6BA89F',
  },
  neutral: {
    black: '#1A1A24',
    dark: '#2D2D3D',
    gray: '#666670',
    light: '#F5F5F0',
    white: '#FFFBF5',
  },
  semantic: {
    success: '#7FD8B8',
    warning: '#FFB347',
    error: '#FF6B6B',
    info: '#B8E0F0',
  },
  accent: '#FF6B9D',
}

export const typography = {
  font: {
    pixel: '"Press Start 2P", monospace',
    sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    mono: '"Courier New", monospace',
  },
  size: {
    xs: '12px',
    sm: '14px',
    base: '16px',
    lg: '20px',
    xl: '24px',
    '2xl': '32px',
  },
  weight: {
    normal: 400,
    bold: 700,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
}

export const spacing = {
  0: '0',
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
}

export const shadows = {
  sm: '4px 4px 0px rgba(0, 0, 0, 0.2)',
  md: '8px 8px 0px rgba(0, 0, 0, 0.15)',
  lg: '12px 12px 0px rgba(0, 0, 0, 0.1)',
  glow: {
    lime: '0 0 20px rgba(196, 240, 200, 0.4)',
    lavender: '0 0 20px rgba(212, 181, 232, 0.4)',
    sky: '0 0 20px rgba(184, 224, 240, 0.4)',
    peach: '0 0 20px rgba(240, 217, 200, 0.4)',
  },
  press: '2px 2px 0px rgba(0, 0, 0, 0.3), inset 0 2px 0px rgba(0, 0, 0, 0.1)',
}

export const borderRadius = {
  sm: '4px',
  base: '8px',
  lg: '12px',
  full: '9999px',
}

export const breakpoints = {
  xs: '320px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
}

export const zIndex = {
  hidden: -1,
  base: 0,
  dropdown: 1000,
  sticky: 1100,
  fixed: 1200,
  modal: 1300,
  popover: 1400,
  tooltip: 1500,
}

export const transitions = {
  fast: '150ms ease-in-out',
  base: '200ms ease-in-out',
  slow: '300ms ease-in-out',
}

// Palettes per diverse console retro
export const gamePalettes = {
  nes: {
    name: 'NES Classic',
    colors: ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF'],
  },
  gameboy: {
    name: 'Game Boy',
    colors: ['#9BBC0F', '#8BAC0F', '#306230', '#0F380F'],
  },
  atari: {
    name: 'Atari 2600',
    colors: ['#000000', '#FFFFFF', '#FF0000', '#FFFF00'],
  },
  snes: {
    name: 'SNES',
    colors: ['#8B008B', '#FF1493', '#1E90FF', '#FFD700'],
  },
}
