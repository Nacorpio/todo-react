import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative asset paths, so the build also works under /todo-react/ on GitHub Pages.
  base: './',
  plugins: [react()],
})
