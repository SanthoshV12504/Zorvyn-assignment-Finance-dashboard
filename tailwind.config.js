/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          navy: 'hsl(var(--brand-navy) / <alpha-value>)',
          surface: 'hsl(var(--brand-surface) / <alpha-value>)',
          emerald: '#10b981',
          "emerald-dark": '#059669',
          slate: 'hsl(var(--brand-slate) / <alpha-value>)',
          text: 'hsl(var(--brand-text) / <alpha-value>)',
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'glass': 'linear-gradient(135deg, hsla(var(--glass-border)) 0%, hsla(var(--glass-bg)) 100%)',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 hsla(var(--glass-glow))',
      }
    },
  },
  plugins: [],
}
