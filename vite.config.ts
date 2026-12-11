import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: '/oposas-tcae/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'data/*.json', 'data/temas/*.json'],
      manifest: {
        name: 'OpoSAS Andalucía · TCAE',
        short_name: 'OpoSAS TCAE',
        description: 'Preparación integral Oposiciones TCAE Servicio Andaluz de Salud (Offline-First)',
        theme_color: '#007A53',
        background_color: '#f8fafc',
        display: 'standalone',
        start_url: '/oposas-tcae/',
        scope: '/oposas-tcae/',
        icons: [
          {
            src: 'favicon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,json}'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024
      }
    })
  ]
});
