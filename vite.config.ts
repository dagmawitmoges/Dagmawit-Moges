import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Inside Docker on Windows/macOS, file changes are only seen by polling.
const env = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env ?? {}
const usePolling = env.VITE_DOCKER_POLLING === 'true'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: usePolling ? { usePolling: true, interval: 300 } : undefined,
  },
})
