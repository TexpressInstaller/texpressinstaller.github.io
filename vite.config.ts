import { fileURLToPath, URL } from 'node:url'
import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Copies the built index.html to 404.html so GitHub Pages serves the SPA
// shell for deep links (e.g. /about, /services) instead of a 404.
function spaGithubPagesFallback() {
  return {
    name: 'spa-github-pages-fallback',
    closeBundle() {
      const distDir = fileURLToPath(new URL('./dist', import.meta.url))
      copyFileSync(resolve(distDir, 'index.html'), resolve(distDir, '404.html'))
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  server: {
    host: '0.0.0.0',
    port: 9001
  },
  plugins: [
    vue(),
    spaGithubPagesFallback()
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
