/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink:      '#0d0d0d',   // page base
        surface:  '#181818',   // cards / panels
        raised:   '#1e1e1e',   // hover state
        raised2:  '#242424',
        line:     '#303030',   // hairline border
        linesoft: '#242424',
        teal:     '#14B8A6',   // brand
        teal2:    '#2DD4BF',
        teal3:    '#7fe9dd',
        teal4:    '#4fd6c4',
        teal5:    '#7fd8cc',
        deep:     '#04201C',   // text on teal
        deep2:    '#062b27',
        muted:    '#969696',
        dim:      '#666666',
        soft:     '#c7c7c7',
        amber:    '#f6c34b',
        blue:     '#8fb3ff',
        violet:   '#b79cff',
        orchid:   '#d99cff',
        cyan:     '#4cc9e0',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        label: '1.1px',
        cta: '1.4px',
        tight2: '-1.4px',
      },
      borderRadius: { none: '0px' },
      maxWidth: { site: '1200px', shell: '1280px' },
      keyframes: {
        grid:     { from: { backgroundPosition: '0 0' }, to: { backgroundPosition: '0 64px' } },
        streak:   { '0%': { transform: 'translateX(-30%) skewX(-18deg)', opacity: 0 }, '20%': { opacity: .9 }, '100%': { transform: 'translateX(230%) skewX(-18deg)', opacity: 0 } },
        shimmer:  { '0%': { backgroundPosition: '200% 50%' }, '100%': { backgroundPosition: '-200% 50%' } },
        marquee:  { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        pulsering:{ '0%,100%': { transform: 'scale(1)', opacity: .5 }, '50%': { transform: 'scale(2)', opacity: 0 } },
        blip:     { '0%,100%': { boxShadow: '0 0 0 0 rgba(20,184,166,.45)' }, '50%': { boxShadow: '0 0 0 14px rgba(20,184,166,0)' } },
        bob:      { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        sweep:    { '0%': { left: '-40%' }, '100%': { left: '110%' } },
        ring:     { from: { transform: 'rotate(0)' }, to: { transform: 'rotate(360deg)' } },
        particle: { '0%': { transform: 'translateY(0) translateX(0)', opacity: 0 }, '12%': { opacity: .9 }, '85%': { opacity: .5 }, '100%': { transform: 'translateY(-380px) translateX(14px)', opacity: 0 } },
        dash:     { to: { strokeDashoffset: '-32' } },
        glow:     { '0%,100%': { boxShadow: '0 0 0 0 rgba(20,184,166,0)' }, '50%': { boxShadow: '0 0 20px 1px rgba(20,184,166,.28)' } },
        feed:     { '0%,17%': { transform: 'translateY(0)' }, '25%,42%': { transform: 'translateY(-34px)' }, '50%,67%': { transform: 'translateY(-68px)' }, '75%,92%': { transform: 'translateY(-102px)' }, '100%': { transform: 'translateY(-136px)' } },
      },
      animation: {
        grid: 'grid 3.2s linear infinite',
        streak: 'streak 3.6s cubic-bezier(.5,0,.75,0) infinite',
        shimmer: 'shimmer 5s linear infinite',
        marquee: 'marquee 22s linear infinite',
        pulsering: 'pulsering 2.6s ease-out infinite',
        blip: 'blip 2s ease-out infinite',
        bob: 'bob 4.2s ease-in-out infinite',
        sweep: 'sweep 3.4s ease-in-out infinite',
        ring: 'ring 26s linear infinite',
        ringslow: 'ring 40s linear infinite reverse',
        dash: 'dash 1s linear infinite',
        glow: 'glow 3.5s ease-in-out infinite',
        feed: 'feed 14s cubic-bezier(.6,0,.3,1) infinite',
      },
    },
  },
  plugins: [],
};
