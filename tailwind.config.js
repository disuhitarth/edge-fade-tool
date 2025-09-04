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
          DEFAULT: "hsl(var(--primary))",
          dark: "hsl(var(--primary-dark))",
          light: "hsl(var(--primary-light))",
        },
        secondary: "hsl(var(--secondary))",
        accent: "hsl(var(--accent))",
        background: "hsl(var(--background))",
        surface: "hsl(var(--surface))",
        foreground: "hsl(var(--foreground))",
        card: "hsl(var(--card))",
        "card-foreground": "hsl(var(--foreground))",
        muted: "hsl(var(--surface))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        subtle: "hsl(var(--subtle))",
        border: "hsl(var(--border))",
        input: "hsl(var(--surface))",
        ring: "hsl(var(--primary))",
      },
      backgroundImage: {
        'gradient-primary': 'var(--gradient-primary)',
        'gradient-surface': 'var(--gradient-surface)',
        'gradient-glow': 'var(--gradient-glow)',
        'gradient-mesh': 'var(--gradient-mesh)',
        'checkerboard': `
          linear-gradient(45deg, hsl(var(--surface) / 0.8) 25%, transparent 25%),
          linear-gradient(-45deg, hsl(var(--surface) / 0.8) 25%, transparent 25%),
          linear-gradient(45deg, transparent 75%, hsl(var(--surface) / 0.8) 75%),
          linear-gradient(-45deg, transparent 75%, hsl(var(--surface) / 0.8) 75%)
        `,
      },
      backgroundSize: {
        'checkerboard': '24px 24px',
      },
      boxShadow: {
        'sm': 'var(--shadow-sm)',
        'DEFAULT': 'var(--shadow)',
        'md': 'var(--shadow-md)',
        'lg': 'var(--shadow-lg)',
        'xl': 'var(--shadow-xl)',
        'glow': 'var(--shadow-glow)',
        'glow-lg': 'var(--shadow-glow-lg)',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'responsive-xs': ['clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem)', '1.4'],
        'responsive-sm': ['clamp(0.875rem, 0.8rem + 0.375vw, 1rem)', '1.5'],
        'responsive-base': ['clamp(1rem, 0.9rem + 0.5vw, 1.125rem)', '1.6'],
        'responsive-lg': ['clamp(1.125rem, 1rem + 0.625vw, 1.25rem)', '1.6'],
        'responsive-xl': ['clamp(1.25rem, 1.1rem + 0.75vw, 1.5rem)', '1.5'],
        'responsive-2xl': ['clamp(1.5rem, 1.3rem + 1vw, 2rem)', '1.4'],
        'responsive-3xl': ['clamp(1.875rem, 1.5rem + 1.875vw, 3rem)', '1.2'],
        'responsive-4xl': ['clamp(2.25rem, 1.8rem + 2.25vw, 4rem)', '1.1'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'shimmer': 'shimmer 3s infinite',
        'slide-in-up': 'slide-in-up 0.8s ease-out forwards',
        'slide-in-left': 'slide-in-left 0.8s ease-out forwards',
        'scale-in': 'scale-in 0.6s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { 
            transform: 'translateY(0px) rotate(0deg)',
            filter: 'blur(0px)'
          },
          '50%': { 
            transform: 'translateY(-20px) rotate(2deg)',
            filter: 'blur(0.5px)'
          }
        },
        'pulse-glow': {
          '0%, 100%': { 
            boxShadow: 'var(--shadow-glow)',
            filter: 'brightness(1)'
          },
          '50%': { 
            boxShadow: 'var(--shadow-glow-lg)',
            filter: 'brightness(1.1)'
          }
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%) skewX(-45deg)' },
          '100%': { transform: 'translateX(200%) skewX(-45deg)' }
        },
        'slide-in-up': {
          '0%': {
            opacity: '0',
            transform: 'translateY(30px)'
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)'
          }
        },
        'slide-in-left': {
          '0%': {
            opacity: '0',
            transform: 'translateX(-30px)'
          },
          '100%': {
            opacity: '1',
            transform: 'translateX(0)'
          }
        },
        'scale-in': {
          '0%': {
            opacity: '0',
            transform: 'scale(0.9)'
          },
          '100%': {
            opacity: '1',
            transform: 'scale(1)'
          }
        }
      },
      backdropBlur: {
        'xs': '2px',
      },
      screens: {
        'xs': '475px',
        '3xl': '1600px',
      },
    },
  },
  plugins: [],
}

