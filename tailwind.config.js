/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // C9 PRO Design System — extracted from prototype
        bg: '#07101d',
        panel: '#0c1727',
        'panel-2': '#101d30',
        'panel-3': '#13233a',
        line: 'rgba(148,163,184,.14)',
        foreground: '#f5f7fb',
        muted: {
          DEFAULT: '#8fa0b7',
          foreground: '#8fa0b7',
        },
        primary: {
          DEFAULT: '#7c3aed',
          foreground: '#ffffff',
          2: '#5b21b6',
        },
        cyan: {
          DEFAULT: '#06b6d4',
          glow: 'rgba(6,182,212,.12)',
        },
        success: '#22c55e',
        warning: '#f59e0b',
        danger: '#ef4444',
        info: '#3b82f6',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        xl: '18px',
        '2xl': '18px',
      },
      boxShadow: {
        card: '0 18px 50px rgba(0,0,0,.24)',
        'primary-glow': '0 8px 25px rgba(124,58,237,.22)',
        'ai-orb': '0 0 35px rgba(168,85,247,.45)',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg,#8b5cf6,#5b21b6)',
        'gradient-cyan': 'linear-gradient(135deg,#06b6d4,#2563eb)',
        'gradient-card': 'linear-gradient(145deg,rgba(16,29,48,.94),rgba(10,21,36,.92))',
        'gradient-sidebar': 'linear-gradient(90deg,rgba(124,58,237,.96),rgba(91,33,182,.72))',
        'gradient-app': 'radial-gradient(circle at 80% -10%,rgba(124,58,237,.16),transparent 35%)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 35px rgba(168,85,247,.45)' },
          '50%': { boxShadow: '0 0 50px rgba(168,85,247,.65)' },
        },
      },
      animation: {
        'fade-in': 'fade-in .3s ease-out',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
