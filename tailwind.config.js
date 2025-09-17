/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210, 80%, 50%)',
        accent: 'hsl(160, 80%, 45%)',
        surface: 'hsl(0, 0%, 100%)',
        background: 'hsl(210, 10%, 98%)',
        border: 'hsl(210, 15%, 88%)',
        success: 'hsl(140, 70%, 40%)',
        warning: 'hsl(30, 80%, 50%)',
        error: 'hsl(0, 70%, 50%)',
        'neutral-100': 'hsl(0, 0%, 95%)',
        'neutral-500': 'hsl(0, 0%, 50%)',
        'neutral-700': 'hsl(0, 0%, 30%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.08)',
        'modal': '0 12px 28px hsla(0, 0%, 0%, 0.16)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms cubic-bezier(0.215, 0.610, 0.355, 1.000)',
      }
    },
  },
  plugins: [],
}