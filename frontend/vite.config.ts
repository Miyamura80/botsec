import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative paths, so the build works at botsec.org and at github.io/botsec/.
  base: './',
  plugins: [react(), tailwindcss()],
})
