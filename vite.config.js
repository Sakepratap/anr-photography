import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Put three.js packages in their own vendor chunk
          if (id.includes('three') || id.includes('@react-three')) {
            return 'three-vendor';
          }
          // Put framer-motion in its own chunk
          if (id.includes('framer-motion')) {
            return 'framer-vendor';
          }
          // Put lucide-react in its own chunk
          if (id.includes('lucide-react')) {
            return 'icons-vendor';
          }
        }
      }
    },
    chunkSizeWarningLimit: 1000
  },
  server: {
    port: 3000,
    host: true,
    watch: {
      ignored: ['**/public/**']
    }
  }
})
