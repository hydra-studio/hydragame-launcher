import type { Config } from 'tailwindcss'

export default {
  content: ['./src/renderer/**/*.{html,tsx,ts}'],
  theme: {
    extend: {
      colors: {
        ink: '#0b0e16',
        panel: '#121726',
        panel2: '#1a2033',
        steel: { DEFAULT: '#0c0d11', 2: '#15171d', 3: '#1d2028' },
        bronze: { DEFAULT: '#8a5f2a', light: '#c79a52', dark: '#4a3114' },
        ember: '#ff7a2f',
        gold: { DEFAULT: '#c9a45c', light: '#f0d58a', dark: '#8a6d33' }
      },
      fontFamily: { title: ['Cinzel', 'serif'], display: ['"Barlow Condensed"', 'Inter', 'sans-serif'], body: ['Inter', 'system-ui', 'sans-serif'] }
    }
  }
} satisfies Config
