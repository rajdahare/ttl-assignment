/**
 * Design tokens – match Figma (TTL brand)
 * Replace with exact values from Figma if provided.
 */
export const theme = {
  colors: {
    primary: '#C41E3A',      // TTL red
    primaryDark: '#A01830',
    white: '#FFFFFF',
    black: '#000000',
    text: '#000000',
    textMuted: '#333333',
    overlay: 'rgba(0, 0, 0, 0.4)',
    benefitsBg: '#FFF5F5',  // light pink/red tint
  },
  fonts: {
    heading: '"Inter", "Segoe UI", sans-serif',
    body: '"Inter", "Segoe UI", sans-serif',
  },
  breakpoints: {
    mobile: 480,
    tablet: 768,
    desktop: 1024,
    wide: 1280,
  },
  spacing: {
    section: 'clamp(3rem, 5vw, 5rem)',
    container: 'clamp(1rem, 4vw, 2rem)',
  },
  transition: '0.25s ease',
};

export default theme;
