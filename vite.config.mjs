import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { nodePolyfills } from 'vite-plugin-node-polyfills' // <-- IMPORTUL NOU

export default defineConfig({
  plugins: [
    react(),
    nodePolyfills(), // <-- PLUGINUL PENTRU SOLANA
  ],
  clearScreen: false,
  server: {
    port: 3000
  }
})