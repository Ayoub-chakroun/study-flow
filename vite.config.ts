import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves the site under /<repo>/, so the deploy sets BASE_PATH.
  base: process.env.BASE_PATH ?? '/',
  build: { chunkSizeWarningLimit: 1500 },
  define: { __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)) },
  plugins: [
    react(),
    // Makes the app installable on PC (Chrome/Edge "Install app") and Android, and work offline.
    VitePWA({
      registerType: 'prompt',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      // Diagrams (Mermaid) are large; cache them too so lessons work fully offline.
      workbox: { maximumFileSizeToCacheInBytes: 12 * 1024 * 1024, globPatterns: ['**/*.{js,css,html,svg,png,woff2}'] },
      manifest: {
        name: 'Study Flow',
        short_name: 'Study Flow',
        description: 'Lessons, flashcards and exam prep for CS courses, languages and stacks.',
        theme_color: '#F3F5F8',
        background_color: '#F3F5F8',
        display: 'standalone',
        start_url: '.',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          { src: 'icon.svg', sizes: 'any', type: 'image/svg+xml' },
        ],
      },
    }),
  ],
})
