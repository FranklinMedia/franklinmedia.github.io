import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  // The development mode build swaps in React's development build, which
  // reports hydration mismatches in full instead of as an error code.
  define:
    mode === 'development' ? { 'process.env.NODE_ENV': JSON.stringify('development') } : {},
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    // The prerender step writes the per-route HTML files into dist/ after
    // this build, so the client build must not wipe them on rebuild.
    emptyOutDir: true,
    // The prerender step reads the manifest to find the client bundle, so it
    // does not depend on the HTML the previous run wrote.
    manifest: true,
  },
}))
