import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 300,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('node_modules/react-router-dom/')
          ) {
            return 'react'
          }
          if (id.includes('node_modules/motion/') || id.includes('node_modules/framer-motion/')) {
            return 'motion'
          }
          if (id.includes('node_modules/radix-ui/') || id.includes('node_modules/@radix-ui/')) {
            return 'radix'
          }
          if (
            id.includes('node_modules/zod/') ||
            id.includes('node_modules/react-hook-form/') ||
            id.includes('node_modules/@hookform/')
          ) {
            return 'forms'
          }
          if (
            id.includes('node_modules/react-icons/') ||
            id.includes('node_modules/lucide-react/')
          ) {
            return 'icons'
          }
        },
      },
    },
  },
})
