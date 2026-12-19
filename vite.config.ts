import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Fontes e imagens ficam como arquivos próprios (cacheáveis), nunca embutidas no CSS/JS.
    assetsInlineLimit: 0,
  },
})
