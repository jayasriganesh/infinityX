import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const projectRoot = dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, projectRoot, '')

  return {
    root: projectRoot,
    envDir: projectRoot,
    base: env.VITE_BASE_PATH || '/',
    publicDir: resolve(projectRoot, 'public'),
    plugins: [react()],
  }
})
