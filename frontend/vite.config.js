import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Локально и на Vercel сайт лежит в корне. Для GitHub Pages: npm run build:pages (VITE_BASE=/Coffee-Shop/)
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
})
