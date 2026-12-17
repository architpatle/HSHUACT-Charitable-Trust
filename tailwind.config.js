/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#19324A',
          50: '#EEF3F7',
          100: '#D8E2EC',
          200: '#B1C5D9',
          300: '#7FA0BE',
          400: '#4E7799',
          500: '#2F5478',
          600: '#19324A',
          700: '#142839',
          800: '#101F2D',
          900: '#0B1620',
        },
        teal: {
          DEFAULT: '#3D7775',
          50: '#EFF6F6',
          100: '#D9EAEA',
          200: '#B3D5D5',
          300: '#86BCBB',
          400: '#5A9C9B',
          500: '#3D7775',
          600: '#336261',
          700: '#294E4D',
          800: '#1F3B3A',
          900: '#152827',
        },
        terracotta: {
          DEFAULT: '#C47A5A',
          50: '#FBF3EF',
          100: '#F5E3DA',
          200: '#EAC5B0',
          300: '#DCA281',
          400: '#C47A5A',
          500: '#B06444',
          600: '#945236',
          700: '#77412B',
          800: '#5B3220',
          900: '#422417',
        },
        sand: {
          DEFAULT: '#F6F2EA',
          deep: '#EDE6D8',
          dark: '#DED4C0',
        },
        charcoal: '#2B2B2B',
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Outfit"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(25,50,74,0.06), 0 8px 24px rgba(25,50,74,0.08)',
        lift: '0 2px 4px rgba(25,50,74,0.08), 0 16px 40px rgba(25,50,74,0.14)',
      },
    },
  },
  plugins: [],
};
