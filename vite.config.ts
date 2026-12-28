import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    // Set VITE_BASE=/your-repo-name/ when deploying to a GitHub Pages project site.
    base: env.VITE_BASE || '/',
    plugins: [react(), tailwindcss()],
  }
})
