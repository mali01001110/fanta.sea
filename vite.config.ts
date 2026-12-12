import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // ECC/ is a read-only skills library with its own git repo; never watch or serve it.
    watch: { ignored: ['**/ECC/**'] },
    fs: { deny: ['ECC/**'] },
  },
  optimizeDeps: {
    entries: ['index.html'],
  },
})
