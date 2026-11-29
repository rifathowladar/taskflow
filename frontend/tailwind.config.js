import colors from 'tailwindcss/colors';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      // These palette aliases map to the brief's colors:
      // primary-500 = #6366F1, secondary-500 = #8B5CF6, success-500 = #22C55E,
      // warning-500 = #F59E0B, danger-500 = #EF4444.
      // Light background = slate-50 (#F8FAFC), dark background = slate-900 (#0F172A).
      colors: {
        primary: colors.indigo,
        secondary: colors.violet,
        success: colors.green,
        warning: colors.amber,
        danger: colors.red,
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      keyframes: {
        'modal-in': {
          from: { opacity: '0', transform: 'translateY(8px) scale(0.98)' },
          to: { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'toast-in': {
          from: { opacity: '0', transform: 'translateX(12px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
      },
      animation: {
        'modal-in': 'modal-in 160ms ease-out',
        'toast-in': 'toast-in 180ms ease-out',
      },
    },
  },
  plugins: [],
};
