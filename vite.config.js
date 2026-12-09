import { defineConfig } from 'vite'

// Fase 0: solo se configura el entorno de pruebas (jsdom simula el navegador).
// En la oleada 1 se agrega el plugin de React y la configuración del sitio.
export default defineConfig({
  test: {
    environment: 'jsdom',
  },
})
