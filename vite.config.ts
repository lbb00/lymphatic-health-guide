import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { seoPlugin } from './src/seo-plugin'
import { resolve } from 'node:path'

export default defineConfig({
  base: process.env.PAGES_BASE_PATH || '/',
  plugins: [react(), seoPlugin()],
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
        en_home: resolve(__dirname, 'en/index.html'),
        en_basics: resolve(__dirname, 'en/basics/index.html'),
        en_anatomy: resolve(__dirname, 'en/anatomy/index.html'),
        en_cdt: resolve(__dirname, 'en/cdt/index.html'),
        en_erysipelas: resolve(__dirname, 'en/erysipelas/index.html'),
        en_lva: resolve(__dirname, 'en/lva/index.html'),
        'en_manual-drainage': resolve(__dirname, 'en/manual-drainage/index.html'),
        en_sources: resolve(__dirname, 'en/sources/index.html'),
        en_treatments: resolve(__dirname, 'en/treatments/index.html'),
        en_vlnt: resolve(__dirname, 'en/vlnt/index.html'),
      },
    },
  },
})
