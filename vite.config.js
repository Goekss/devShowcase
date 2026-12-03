import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    
  ],

  base: './',

  // Auch aus dem lokalen Netz erreichbar (Handy/anderes Gerät im gleichen Subnetz).
  // Aufruf dann z. B. über http://192.168.x.y:5199
  server: {
    host: true,          // = 0.0.0.0, lauscht auf allen Interfaces
    port: 5199,
    strictPort: true,
  },
  preview: {
    host: true,
    port: 5199,
    strictPort: true,
  },
})
