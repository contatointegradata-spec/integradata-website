/** @type {import('tailwindcss').Config} */
// Cores extraídas da logo da Integradata (infinito azul/verde sobre azul-marinho).
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#05031F',
          900: '#08052F',
          800: '#0C0749', // fundo da logo
          700: '#140E63',
          600: '#1E1785',
        },
        brand: {
          blue: '#2B28E0', // azul do infinito
          'blue-light': '#6E6BF2',
          green: '#86D13A', // verde do infinito / anel
          'green-light': '#A6E86A',
          'green-dark': '#5FAE18',
        },
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      maxWidth: {
        content: '72rem',
      },
    },
  },
  plugins: [],
}
