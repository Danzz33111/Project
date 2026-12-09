import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(root, 'src'),
      '@components': path.resolve(root, 'src/components'),
      '@modules': path.resolve(root, 'src/modules'),
      '@data': path.resolve(root, 'src/data'),
      '@hooks': path.resolve(root, 'src/hooks'),
      '@services': path.resolve(root, 'src/services'),
      '@contexts': path.resolve(root, 'src/contexts'),
      '@styles': path.resolve(root, 'src/styles'),
      '@app': path.resolve(root, 'src/app'),
      '@utils': path.resolve(root, 'src/utils'),
    },
  },
  server: {
    port: 5173,
    open: false,
  },
  build: {
    target: 'es2022',
    sourcemap: true,
  },
})
