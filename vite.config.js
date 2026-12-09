import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Rutas relativas: el sitio funciona igual en local y en GitHub Pages.
  base: './',
  test: {
    environment: 'jsdom',
  },
})
