import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import devApi from './dev-api.js'

export default defineConfig({
  plugins: [react(), tailwindcss(), devApi()],

  server: {
    proxy: {
      '/api/auth': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },

      '/api/cg': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },

      '/api/favorites': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
})
