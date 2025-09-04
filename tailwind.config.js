/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "hsl(262 83% 58%)",
          50: "hsl(262 83% 95%)",
          100: "hsl(262 83% 90%)",
          200: "hsl(262 83% 80%)",
          300: "hsl(262 83% 70%)",
          400: "hsl(262 83% 60%)",
          500: "hsl(262 83% 58%)",
          600: "hsl(262 83% 50%)",
          700: "hsl(262 83% 40%)",
          800: "hsl(262 83% 30%)",
          900: "hsl(262 83% 20%)",
        },
        background: "hsl(240 10% 3.9%)",
        foreground: "hsl(0 0% 98%)",
        card: "hsl(240 10% 8%)",
        "card-foreground": "hsl(0 0% 98%)",
        muted: "hsl(240 4% 16%)",
        "muted-foreground": "hsl(240 5% 64%)",
        border: "hsl(240 4% 16%)",
        input: "hsl(240 4% 16%)",
        ring: "hsl(262 83% 58%)",
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, hsl(262 83% 58%) 0%, hsl(292 84% 61%) 100%)',
        'gradient-secondary': 'linear-gradient(135deg, hsl(240 10% 8%) 0%, hsl(240 4% 16%) 100%)',
        'checkerboard': `
          linear-gradient(45deg, rgba(255,255,255,0.1) 25%, transparent 25%),
          linear-gradient(-45deg, rgba(255,255,255,0.1) 25%, transparent 25%),
          linear-gradient(45deg, transparent 75%, rgba(255,255,255,0.1) 75%),
          linear-gradient(-45deg, transparent 75%, rgba(255,255,255,0.1) 75%)
        `,
      },
      backgroundSize: {
        'checkerboard': '20px 20px',
      },
      boxShadow: {
        'primary': '0 25px 50px -12px hsl(262 83% 58% / 0.25)',
        'card': '0 20px 25px -5px hsl(0 0% 0% / 0.1), 0 10px 10px -5px hsl(0 0% 0% / 0.04)',
        'glow': '0 0 20px hsl(262 83% 58% / 0.6)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'pulse-slow': 'pulse 3s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        glow: {
          'from': { boxShadow: '0 0 20px hsl(262 83% 58% / 0.6)' },
          'to': { boxShadow: '0 0 30px hsl(262 83% 58% / 0.8), 0 0 40px hsl(262 83% 58% / 0.6)' }
        }
      }
    },
  },
  plugins: [],
}

