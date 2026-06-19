/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        ink: '#080808',
        charcoal: '#111111',
        champagne: '#C8A96A',
        ivory: '#F5EFE4',
        mist: '#BEB7AA'
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        glow: '0 24px 80px rgba(0, 0, 0, 0.45)'
      }
    }
  },
  plugins: []
};
