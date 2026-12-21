/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      screens: {
        // Touch-first devices (phones/tablets): enlarge tap targets without touching desktop.
        touch: { raw: '(pointer: coarse)' },
      },
      colors: {
        // Brand palette
        forest: { DEFAULT: '#1d4e1a', dark: '#143611', light: '#2c6a27' },
        cream: '#fcf3d9',
        butter: '#ffecb8',
        // Illustration accents
        caramel: '#c8791f',
        milk: '#f6e7c6',
        matcha: '#8bb04a',
        berry: '#c4577a',
        mint: '#bfe3c0',
        espresso: '#3b2416',
        sea: '#a9d6d0',
      },
      fontFamily: {
        display: ['Calistoga', 'Georgia', 'serif'],
        body: ['"Cabin Condensed"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 30px -12px rgba(29,78,26,.35)',
        lift: '0 22px 44px -18px rgba(29,78,26,.5)',
      },
      keyframes: {
        'fade-up': { '0%': { opacity: 0, transform: 'translateY(24px)' }, '100%': { opacity: 1, transform: 'none' } },
        'fade-in': { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        steam: {
          '0%': { opacity: 0, transform: 'translateY(8px) scaleX(1)' },
          '30%': { opacity: .75 },
          '100%': { opacity: 0, transform: 'translateY(-22px) scaleX(1.25)' },
        },
        float: { '0%,100%': { transform: 'translateY(0) rotate(var(--r,0deg))' }, '50%': { transform: 'translateY(-10px) rotate(var(--r,0deg))' } },
        pop: { '0%': { transform: 'scale(1)' }, '40%': { transform: 'scale(1.35)' }, '100%': { transform: 'scale(1)' } },
        'slide-in': { '0%': { transform: 'translateX(100%)' }, '100%': { transform: 'none' } },
        'pulse-ring': { '0%': { transform: 'scale(.9)', opacity: .7 }, '100%': { transform: 'scale(1.8)', opacity: 0 } },
      },
      animation: {
        'fade-up': 'fade-up .7s cubic-bezier(.2,.7,.2,1) both',
        'fade-in': 'fade-in .4s ease both',
        steam: 'steam 2.8s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        pop: 'pop .45s ease',
        'slide-in': 'slide-in .38s cubic-bezier(.2,.8,.2,1) both',
        'pulse-ring': 'pulse-ring 1.8s ease-out infinite',
      },
    },
  },
  plugins: [],
}
