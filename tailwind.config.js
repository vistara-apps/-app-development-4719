/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220, 90%, 50%)',
        secondary: 'hsl(150, 60%, 40%)',
        accent: 'hsl(40, 90%, 50%)',
        success: 'hsl(120, 70%, 40%)',
        warning: 'hsl(45, 100%, 50%)',
        error: 'hsl(0, 80%, 50%)',
        background: 'hsl(0, 0%, 98%)',
        surface: 'hsl(0, 0%, 100%)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(220,20%,20%,0.12)',
        'popover': '0 16px 48px hsla(220,20%,20%,0.16)',
      },
      animation: {
        'fadeIn': 'fadeIn 0.25s cubic-bezier(0.22,1,0.36,1)',
        'slideUp': 'slideUp 0.4s cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      }
    },
  },
  plugins: [],
}