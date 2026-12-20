import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves the site at https://<user>.github.io/My_Portfolio/
  base: '/My_Portfolio/',
})
