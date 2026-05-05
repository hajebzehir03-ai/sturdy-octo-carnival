import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configurazione Vite con plugin React
export default defineConfig({
  plugins: [react()],
  server: { port: 5173 }
})
