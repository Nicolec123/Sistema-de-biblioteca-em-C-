import path from 'path'
import { fileURLToPath } from 'url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Usar caminho absoluto da pasta do projeto (evita problemas com # no caminho)
const dirname = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.resolve(dirname)

export default defineConfig({
  root: projectRoot,
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(projectRoot, 'src'),
    },
  },
  server: {
    port: 3000,
    fs: {
      allow: [projectRoot],
    },
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
})
