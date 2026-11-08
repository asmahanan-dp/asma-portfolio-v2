import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // The assistant/appointment endpoints use the documented PUBLIC_ prefix,
  // which is safe to expose. Never put a secret behind this prefix.
  envPrefix: ["VITE_", "PUBLIC_"],
})
