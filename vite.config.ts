import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/chipify/projects/da3643c8-567c-4417-a1a5-3a3a87c7c280/preview',
  plugins: [react()],
  server: {
    port: 5203,
    host: true,
    strictPort: true,
    hmr: {
      // HMR will be proxied through our backend
      port: 5203,
    },
  },
})
