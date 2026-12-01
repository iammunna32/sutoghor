/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'xs': '360px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
    },
    extend: {
      colors: {
        bg: 'var(--bg)',
        'bg-alt': 'var(--bg-alt)',
        primary: 'var(--primary)',
        accent: 'var(--accent)',
        highlight: 'var(--highlight)',
        secondary: 'var(--secondary)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        line: 'var(--line)',
      },
      fontFamily: {
        display: 'var(--font-display)',
        body: 'var(--font-body)',
        accent: 'var(--font-accent)',
      },
      maxWidth: {
        'content': '1200px',
      },
      borderRadius: {
        'card': '16px',
        'pill': '999px',
      },
      boxShadow: {
        'warm': '0 8px 24px -4px rgba(43, 38, 35, 0.06), 0 2px 6px -1px rgba(43, 38, 35, 0.04)',
        'warm-lg': '0 16px 36px -6px rgba(31, 42, 92, 0.10), 0 4px 12px -2px rgba(43, 38, 35, 0.05)',
      }
    },
  },
  plugins: [],
};
