import formsPlugin from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,css}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Palet Light Mode (Default)
        primary: {
          DEFAULT: '#7C3AED', // violet-600
          light: '#A78BFA',  // violet-400
          dark: '#6D28D9',   // violet-700
        },
        secondary: {
          DEFAULT: '#0EA5E9', // sky-500
          light: '#38BDF8',  // sky-400
          dark: '#0284C7',   // sky-600
        },
        accent: {
          DEFAULT: '#EC4899', // pink-500
          light: '#F472B6',  // pink-400
          dark: '#DB2777',   // pink-600
        },
        neutral: {
          DEFAULT: '#64748B', // slate-500
          light: '#E2E8F0',  // slate-200
          dark: '#334155',   // slate-700
        },
        'base-100': '#FFFFFF',
        'base-200': '#F1F5F9',
        'base-300': '#E2E8F0',
        'base-content': '#0F172A',

        // Palet Dark Mode
        'dark-primary': {
          DEFAULT: '#A78BFA',
          light: '#C4B5FD',
          dark: '#8B5CF6',
        },
        'dark-secondary': {
          DEFAULT: '#38BDF8',
          light: '#7DD3FC',
          dark: '#0EA5E9',
        },
        'dark-accent': {
          DEFAULT: '#F472B6',
          light: '#F9A8D4',
          dark: '#EC4899', // <-- FIX: Dihapus satu '#'
        },
        'dark-neutral': {
          DEFAULT: '#94A3B8',
          light: '#CBD5E1',
          dark: '#64748B',
        },
        'dark-base-100': '#0F012B',
        'dark-base-200': '#1E0E3A',
        'dark-base-300': '#301D4C',
        'dark-base-content': '#E2E8F0',

        // Warna semantik
        info: {
          DEFAULT: '#0EA5E9',
          dark: '#38BDF8'
        },
        success: {
          DEFAULT: '#10B981',
          dark: '#34D399'
        },
        warning: {
          DEFAULT: '#F59E0B',
          dark: '#FBBF24'
        },
        danger: {
          DEFAULT: '#EF4444',
          dark: '#F87171'
        },
      },
      
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },

      backdropBlur: {
        xs: '2px',
      },
      
      backgroundImage: {
        'dark-gradient': 'linear-gradient(135deg, #0F012B 0%, #09001A 100%)',
        'hero-card': "url('https://i.imgur.com/gYfQXcT.jpeg')",
        'explore-1': "url('https://i.imgur.com/mJDCGfF.jpeg')",
        'explore-2': "url('https://i.imgur.com/v82iK2E.jpeg')",
        'explore-3': "url('https://i.imgur.com/V7TqUuH.jpeg')",
        'explore-4': "url('https://i.imgur.com/t3mEwz3.jpeg')",
        'explore-5': "url('https://i.imgur.com/s6NlTqA.jpeg')",
        'explore-6': "url('https://i.imgur.com/Jq9rW8G.jpeg')",
        'explore-7': "url('https://i.imgur.com/Bv6bFqB.jpeg')",
        'pop-1': "url('https://i.imgur.com/8QQsC5F.jpeg')",
        'pop-2': "url('https://i.imgur.com/iR3eAro.jpeg')",
        'pop-3': "url('https://i.imgur.com/R3aVfXw.jpeg')",
        'pop-4': "url('https://i.imgur.com/4qJdJk3.jpeg')",
      },
    },
  },
  plugins: [
    formsPlugin,
  ],
};

