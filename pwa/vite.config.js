import { VitePWA } from 'vite-plugin-pwa';
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: "/snot-inventory/",
  plugins: [react(), VitePWA({
    registerType: 'autoUpdate',
    injectRegister: 'auto',

    pwaAssets: {
      disabled: false, // Aqui meti True porque ainda não tenho um logo
      config: false,
      preset: "minimal-2023",
      image: "public/IP_LogomarcaPrincipal_RGB-Cor.png",
    },

    manifest: {
      name: 'snot-inventory',
      short_name: 'IP',
      description: 'Uma Progressive Web Application para realizar inventários',
      theme_color: '#1E9D8B',
      background_color: '#1E9D8B',
      display: 'standalone', // MUITO IMPORTANTE!
      id: "/snot-inventory/", // Igual ao nome!
      start_url: "/snot-inventory/",
      scope: "/snot-inventory/",

      icons: [
        {
          src: "IP_LogomarcaPrincipal_RGB-Cor.png", // Tem de estar sempre na pasta public
          sizes: "192x192",
          type: "image/png"
        },
        {
          src: "IP_LogomarcaPrincipal_RGB-Cor.png",
          sizes: "512x512",
          type: "image/png"
        }
      ]


    },

    workbox: {
      globPatterns: ['**/*.{js,css,html,svg,png,ico}'],
      cleanupOutdatedCaches: true,
      clientsClaim: true,
    },

    devOptions: {
      enabled: true,
      navigateFallback: 'index.html',
      suppressWarnings: true,
      type: 'module',
    },
  })],
})