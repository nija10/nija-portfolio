/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0d080b', // near-black with warm undertone — main background
          surface: '#160d12', // slightly lighter — card backgrounds
          elevated: '#1f1118', // hover states, modals
        },
        accent: {
          magenta: '#ff2d78', // primary neon — CTAs, glows, highlights
          cyan: '#7de8f0', // secondary — code labels, terminal text, scan lines
          rose: '#ff6ba8', // softer magenta — body links, subtle accents
        },
        text: {
          primary: '#f5f0f2', // warm off-white — body text
          muted: '#9e8d94', // secondary text, captions
          code: '#7de8f0', // monospace elements
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'glow-magenta':
          '0 0 20px rgba(255,45,120,0.4), 0 0 60px rgba(255,45,120,0.15)',
        'glow-cyan':
          '0 0 20px rgba(125,232,240,0.3), 0 0 40px rgba(125,232,240,0.1)',
        card: '0 4px 24px rgba(0,0,0,0.6)',
      },
      transitionTimingFunction: {
        entrance: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
