import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

const TAMANIO_ICONO_CHICO = 192
const TAMANIO_ICONO_GRANDE = 512

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Mesa de Rol',
        short_name: 'Mesas',
        description: 'Organizá tus mesas de juegos de rol',
        theme_color: '#1e1e2e',
        background_color: '#1e1e2e',
        display: 'standalone',
        start_url: '/',
        icons: [
          {
            src: 'icon-192.png',
            sizes: `${TAMANIO_ICONO_CHICO}x${TAMANIO_ICONO_CHICO}`,
            type: 'image/png',
          },
          {
            src: 'icon-512.png',
            sizes: `${TAMANIO_ICONO_GRANDE}x${TAMANIO_ICONO_GRANDE}`,
            type: 'image/png',
          },
        ],
      },
    }),
  ],
})