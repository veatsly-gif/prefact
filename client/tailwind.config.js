/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: { '2xl': '1400px' },
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        prefact: {
          brand: '#4C8C4A',
          'brand-dark': '#3B6F3A',
          'brand-soft': '#DDEED6',
          surface: '#FDFCF7',
          'surface-elevated': '#FFFFFF',
          cream: '#FFF8EC',
          ink: '#1A241C',
          'ink-mute': '#5E6B60',
          blush: '#F7D8DE',
        },
      },
      backgroundImage: {
        'dashboard-gradient': [
          'radial-gradient(ellipse 90% 70% at 8% 18%, rgba(255, 204, 220, 0.55) 0%, rgba(255, 220, 232, 0) 58%)',
          'radial-gradient(ellipse 60% 55% at 82% 8%, rgba(255, 198, 216, 0.38) 0%, rgba(255, 220, 232, 0) 55%)',
          'radial-gradient(ellipse 55% 45% at 52% 92%, rgba(255, 210, 224, 0.28) 0%, rgba(255, 230, 240, 0) 50%)',
          'radial-gradient(ellipse 35% 28% at 68% 42%, rgba(240, 190, 210, 0.18) 0%, transparent 70%)',
          'linear-gradient(108deg, #D2EBD2 0%, #E2F3E0 24%, #ECF2CE 48%, #F5EFB4 72%, #FFF5C2 100%)',
        ].join(', '),
        'dashboard-gradient-dark': [
          'radial-gradient(ellipse 90% 72% at 8% 16%, rgba(45, 212, 191, 0.12) 0%, rgba(15, 23, 42, 0) 56%)',
          'radial-gradient(ellipse 58% 52% at 86% 8%, rgba(52, 211, 153, 0.1) 0%, rgba(15, 23, 42, 0) 52%)',
          'radial-gradient(ellipse 52% 44% at 50% 94%, rgba(20, 83, 45, 0.16) 0%, rgba(15, 23, 42, 0) 50%)',
          'radial-gradient(ellipse 32% 28% at 70% 40%, rgba(99, 102, 241, 0.08) 0%, transparent 72%)',
          'linear-gradient(116deg, #0A101C 0%, #0F172A 28%, #0B1518 55%, #111E2A 100%)',
        ].join(', '),
      },
      boxShadow: {
        'prefact-soft':
          '0 1px 2px rgba(26, 36, 28, 0.04), 0 12px 28px -16px rgba(26, 36, 28, 0.18)',
        'prefact-lift':
          '0 2px 4px rgba(26, 36, 28, 0.05), 0 24px 40px -20px rgba(26, 36, 28, 0.22)',
        'prefact-chip':
          '0 1px 2px rgba(26, 36, 28, 0.06), 0 4px 12px -6px rgba(26, 36, 28, 0.12)',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        sans: [
          'Inter',
          'InterVariable',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
