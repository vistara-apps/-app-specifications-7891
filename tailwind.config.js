/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 4%)',
        surface: 'hsl(240, 10%, 8%)',
        accent: 'hsl(43, 96%, 60%)',
        primary: 'hsl(43, 96%, 50%)',
        success: 'hsl(120, 70%, 50%)',
        danger: 'hsl(0, 70%, 50%)',
        warning: 'hsl(40, 90%, 50%)',
        'text-primary': 'hsl(0, 0%, 95%)',
        'text-secondary': 'hsl(0, 0%, 70%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
        '2xl': '48px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(43, 96%, 50%, 0.12)',
        'inset': 'inset 0 2px 4px hsla(0, 0%, 0%, 0.1)',
      },
    },
  },
  plugins: [],
}