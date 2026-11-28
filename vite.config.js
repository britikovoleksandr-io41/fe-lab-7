import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base: './' — відносні шляхи, щоб збірка працювала на GitHub Pages у підпапці /fe-lab-7/
export default defineConfig({
  base: './',
  plugins: [react()],
})
