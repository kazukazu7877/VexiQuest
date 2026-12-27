import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Inline <= 4 KB SVGs directly so 145+ flags load with zero network requests;
    // larger COA flags are emitted as content-hashed immutable assets.
    assetsInlineLimit: 4096,
  },
})
