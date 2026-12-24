import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  // Only used by the build-time prerender step (vite build --ssr, see scripts/prerender.mjs):
  // bundle libraries into the renderer so older-format packages load correctly in Node.
  ssr: {
    noExternal: true,
  },
  server: {
    host: '0.0.0.0',   // listen on all IPs
    port: 5173,        
  },
})
