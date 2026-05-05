/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Palette dark dashboard
        bg: '#0A0A0F',
        sidebar: '#111118',
        panel: '#15151D',
        border: '#22222C',
        accent: '#6366F1',
        accentHover: '#7C7FF2',
        muted: '#8A8A99',
        textPrimary: '#E8E8F0'
      },
      fontFamily: {
        display: ['Geist', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
}
