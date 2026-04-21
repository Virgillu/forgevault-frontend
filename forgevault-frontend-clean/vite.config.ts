import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    headers: {
      'Content-Security-Policy': "script-src 'unsafe-eval' 'unsafe-inline' 'self' http://localhost:* https://connect.cookie3.co",
    },
  },
})