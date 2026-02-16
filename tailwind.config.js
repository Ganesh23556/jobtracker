/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fafaf9', // Warm off-white
          100: '#f5f5f4',
          200: '#e7e5e4',
          300: '#d6d3d1',
          400: '#a8a29e',
          500: '#78716c',
          600: '#57534e',
          700: '#44403c', // Text primary
          800: '#292524',
          900: '#1c1917',
          950: '#0c0a09',
        },
        border: '#e7e5e4', // brand-200
        input: '#e7e5e4', // brand-200
        ring: '#a8a29e', // brand-400
        background: '#fafaf9', // brand-50
        foreground: '#1c1917', // brand-900
        primary: {
          DEFAULT: '#1c1917', // brand-900
          foreground: '#fafaf9', // brand-50
        },
        secondary: {
          DEFAULT: '#f5f5f4', // brand-100
          foreground: '#1c1917', // brand-900
        },
        destructive: {
          DEFAULT: '#ef4444',
          foreground: '#fafaf9',
        },
        muted: {
          DEFAULT: '#f5f5f4', // brand-100
          foreground: '#78716c', // brand-500
        },
        accent: {
          DEFAULT: '#991b1b', // Deep Red (red-800)
          foreground: '#ffffff',
        },
        popover: {
          DEFAULT: '#ffffff',
          foreground: '#1c1917',
        },
        card: {
          DEFAULT: '#ffffff',
          foreground: '#1c1917',
        },
        surface: '#ffffff',
      },
      borderRadius: {
        lg: "0.5rem",
        md: "calc(0.5rem - 2px)",
        sm: "calc(0.5rem - 4px)",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      },
    },
  },
  plugins: [],
}
