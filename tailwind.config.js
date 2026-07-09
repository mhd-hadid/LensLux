/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#111111",
        secondary: "#FFFFFF",
        accent: {
          light: "#E5C158",
          DEFAULT: "#D4AF37",
          dark: "#B3922E",
        },
        bgLight: "#F8F8F8",
        darkGray: "#1E1E1E",
        mediumGray: "#767676",
        lightGray: "#E5E5E5",
      },
      borderRadius: {
        'custom': '12px',
      },
      boxShadow: {
        'premium': '0 4px 20px -2px rgba(0, 0, 0, 0.05), 0 2px 10px -1px rgba(0, 0, 0, 0.03)',
        'premium-hover': '0 10px 30px -5px rgba(0, 0, 0, 0.08), 0 4px 15px -2px rgba(0, 0, 0, 0.04)',
        'gold-glow': '0 4px 14px 0 rgba(212, 175, 55, 0.3)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
