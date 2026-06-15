/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Playfair Display', 'Georgia', 'serif'],
        body:    ['DM Sans', 'system-ui', 'sans-serif'],
        mono:    ['DM Mono', 'Courier New', 'monospace'],
      },
      colors: {
        surface:   { DEFAULT: '#f5f0e8', dim: '#ede8df', muted: '#e0d9ce', deep: '#d4cdc0' },
        charcoal:  { DEFAULT: '#1a1a1a', light: '#2e2e2e', muted: '#3a3530' },
        rose:      { DEFAULT: '#c9847a', hover: '#b8736a', light: '#ecd6d2', faint: '#f5ebe9' },
        sage:      { DEFAULT: '#7a9e7e', hover: '#6a8e6e', light: '#c0d8c2', faint: '#e8f2e9' },
        gold:      { DEFAULT: '#c4a45a', hover: '#b39348', light: '#e8d8a8', faint: '#f5eed8' },
        ink:       { primary: '#1a1a1a', secondary: '#3a3530', muted: '#6a6460', faint: '#9a9490' },
        boundary:  { DEFAULT: '#d4cec4', strong: '#b8b0a4' },
        // shadcn
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card:       { DEFAULT: 'hsl(var(--card))', foreground: 'hsl(var(--card-foreground))' },
        popover:    { DEFAULT: 'hsl(var(--popover))', foreground: 'hsl(var(--popover-foreground))' },
        primary:    { DEFAULT: 'hsl(var(--primary))', foreground: 'hsl(var(--primary-foreground))' },
        secondary:  { DEFAULT: 'hsl(var(--secondary))', foreground: 'hsl(var(--secondary-foreground))' },
        muted:      { DEFAULT: 'hsl(var(--muted))', foreground: 'hsl(var(--muted-foreground))' },
        accent:     { DEFAULT: 'hsl(var(--accent))', foreground: 'hsl(var(--accent-foreground))' },
        destructive:{ DEFAULT: 'hsl(var(--destructive))', foreground: 'hsl(var(--destructive-foreground))' },
        border: 'hsl(var(--border))',
        input:  'hsl(var(--input))',
        ring:   'hsl(var(--ring))',
        chart: {
          1: 'hsl(var(--chart-1))',
          2: 'hsl(var(--chart-2))',
          3: 'hsl(var(--chart-3))',
          4: 'hsl(var(--chart-4))',
          5: 'hsl(var(--chart-5))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      boxShadow: {
        'surface-sm': '0 1px 3px rgba(26,26,26,0.07), 0 1px 2px rgba(26,26,26,0.04)',
        'surface-md': '0 4px 12px rgba(26,26,26,0.09), 0 2px 4px rgba(26,26,26,0.05)',
        'surface-lg': '0 12px 32px rgba(26,26,26,0.13), 0 4px 8px rgba(26,26,26,0.07)',
      },
      keyframes: {
        'accordion-down': { from: { height: '0' }, to: { height: 'var(--radix-accordion-content-height)' } },
        'accordion-up':   { from: { height: 'var(--radix-accordion-content-height)' }, to: { height: '0' } },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up':   'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
