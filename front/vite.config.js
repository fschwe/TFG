import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0', // Permitir conexiones externas
    port: 5173,
    watch: {
      usePolling: true, // Necesario para Docker y WSL
    },
    hmr: {
      port: 5173, // Puerto para hot module replacement
    }
  }
})
