import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [react(), VitePWA({
    registerType: 'autoUpdate',
    manifest: {
      name: 'CampusEats · s3-team-adam',
      short_name: 'CampusEats',
      start_url: '/',
      display: 'standalone',
      theme_color: '#0f766e',
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
    },
    workbox: {
      navigateFallback: '/index.html',
      runtimeCaching: [
        // ── Feature: Favourites · owner 2418711 ──
        {
          urlPattern: /\/api\/vendors\.json$/,
          handler: 'StaleWhileRevalidate',
          options: { cacheName: 'favourites-vendors' },
        },
      ],
    },
  })],
})