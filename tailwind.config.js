/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210, 70%, 50%)',
        accent: 'hsl(160, 60%, 45%)',
        bg: 'hsl(214, 30%, 98%)',
        surface: 'hsl(0, 0%, 100%)',
        text: 'hsl(210, 20%, 20%)',
      },
      borderRadius: {
        'sm-custom': '4px',
        'md-custom': '8px', 
        'lg-custom': '12px',
      },
      spacing: {
        'sm-custom': '4px',
        'md-custom': '8px',
        'lg-custom': '16px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 20%, 15%, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-in': 'slideIn 200ms cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}