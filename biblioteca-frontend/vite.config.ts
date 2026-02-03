import fs from 'fs'
import path from 'path'
import { fileURLToPath, pathToFileURL } from 'url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.resolve(__dirname)
const mainEntry = path.join(projectRoot, 'src', 'main.tsx')
const mainEntryFileUrl = pathToFileURL(mainEntry).href

// Plugin: path com # no Windows quebra Vite — resolvemos pelo file URL e lemos o arquivo nós mesmos
function fixEntryPath() {
  return {
    name: 'fix-entry-path',
    resolveId(id: string) {
      if (id === '/src/main.tsx' || id === 'src/main.tsx' || id === './src/main.tsx') {
        return mainEntryFileUrl
      }
    },
    load(id: string) {
      if (id === mainEntryFileUrl && fs.existsSync(mainEntry)) {
        return fs.readFileSync(mainEntry, 'utf-8')
      }
    },
  }
}

export default defineConfig({
  root: projectRoot,
  base: './',
  plugins: [fixEntryPath(), react()],
  resolve: {
    alias: {
      '@': path.join(projectRoot, 'src'),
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
