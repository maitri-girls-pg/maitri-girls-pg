import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' makes asset paths relative, so the built site works on
// GitHub Pages under any repository name (user.github.io/repo/).
export default defineConfig({
  plugins: [react()],
  base: './',
})
