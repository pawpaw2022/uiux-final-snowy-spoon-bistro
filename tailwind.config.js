/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        christmas: {
          red: '#c41e3a',
          darkRed: '#8b0000',
          green: '#165b33',
          darkGreen: '#0d3d23',
          gold: '#ffd700',
          cream: '#fffaf0',
          snow: '#f8f8ff',
          pine: '#234f1e',
        }
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Nunito', 'sans-serif'],
      },
      animation: {
        'snow-fall': 'snowfall 10s linear infinite',
        'twinkle': 'twinkle 2s ease-in-out infinite',
        'bounce-slow': 'bounce 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        snowfall: {
          '0%': { transform: 'translateY(-10vh) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(100vh) rotate(360deg)', opacity: '0.3' },
        },
        twinkle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backgroundImage: {
        'christmas-gradient': 'linear-gradient(135deg, #165b33 0%, #0d3d23 50%, #8b0000 100%)',
        'snow-pattern': 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}

