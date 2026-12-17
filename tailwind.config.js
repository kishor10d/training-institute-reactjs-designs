/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // CampusNexus logo palette
        cn: {
          navy: '#0B2A6F',
          deep: '#050B24',
          ink: '#0B1B3A',
          blue: '#1E6FE0',
          sky: '#22B8F0',
          orange: '#FF7A1A',
          amber: '#FFB020',
          paper: '#F6F9FD',
        },
      },
      fontFamily: {
        poppins: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        inter: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sora: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
