/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        parchment: {
          50: '#FCF6E8',
          100: '#F6E7C8',
          200: '#EAD5AC',
          300: '#DCC08C',
        },
        ivory: '#FFFDF7',
        burgundy: {
          DEFAULT: '#7A1230',
          dark: '#53091E',
          deep: '#3B0514',
          light: '#9E1F44',
        },
        gold: {
          DEFAULT: '#C9A24B',
          light: '#E8CD82',
          pale: '#F3E3B3',
          dark: '#8C681B',
          bronze: '#705010',
        },
        emerald: {
          royal: '#14452F',
          dark: '#0C2E1F',
          soft: '#1F5C40',
        },
        floral: {
          rose: '#B8294A',
          crimson: '#981B38',
          marigold: '#D9821E',
        },
        peacock: {
          teal: '#15616D',
          deep: '#0E444D',
        },
        ink: {
          DEFAULT: '#2D161C',
          muted: '#5D4047',
          soft: '#7A5B62',
        },
      },
      fontFamily: {
        script: ['"Great Vibes"', '"Brush Script MT"', 'cursive'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Lora', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        devanagari: ['"Noto Serif Devanagari"', 'serif'],
      },
      boxShadow: {
        royal: '0 20px 50px -15px rgba(83, 9, 30, 0.16), 0 4px 16px -4px rgba(140, 104, 27, 0.14)',
        card: '0 10px 30px -10px rgba(83, 9, 30, 0.10), 0 1px 4px rgba(201, 162, 75, 0.22)',
        gold: '0 0 0 1px rgba(201, 162, 75, 0.45), 0 10px 28px -8px rgba(140, 104, 27, 0.22)',
      },
      backgroundImage: {
        'parchment-grain':
          'radial-gradient(circle at 20% 20%, rgba(255, 253, 247, 0.72) 0%, transparent 55%), radial-gradient(circle at 80% 10%, rgba(232, 205, 130, 0.22) 0%, transparent 45%), linear-gradient(180deg, #FCF6E8 0%, #F6E7C8 48%, #F4E1BD 100%)',
        'royal-burgundy':
          'radial-gradient(circle at 50% 35%, #9E1F44 0%, #7A1230 48%, #47071A 100%)',
        'gold-foil':
          'linear-gradient(135deg, #9A7426 0%, #E8CD82 45%, #C9A24B 72%, #8C681B 100%)',
      },
    },
  },
  plugins: [],
};
