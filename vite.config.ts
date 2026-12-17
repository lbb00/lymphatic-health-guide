import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

export default defineConfig({
  base: process.env.PAGES_BASE_PATH || '/',
  plugins: [react()],
  server: { port: 5173, host: true },
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        basics: resolve(__dirname, 'basics/index.html'),
        anatomy: resolve(__dirname, 'anatomy/index.html'),
        cdt: resolve(__dirname, 'cdt/index.html'),
        erysipelas: resolve(__dirname, 'erysipelas/index.html'),
        lva: resolve(__dirname, 'lva/index.html'),
        sources: resolve(__dirname, 'sources/index.html'),
        treatments: resolve(__dirname, 'treatments/index.html'),
        manualDrainage: resolve(__dirname, 'manual-drainage/index.html'),
        vlnt: resolve(__dirname, 'vlnt/index.html'),
      },
    },
  },
})
