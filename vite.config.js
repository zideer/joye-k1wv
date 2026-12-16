import { defineConfig } from 'vite';

// GitHub Pages 项目站点地址：https://zideer.github.io/joye-k1wv/
export default defineConfig({
  base: '/joye-k1wv/',
  server: {
    port: 5176,
    open: false
  },
  preview: {
    port: 4176
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900
  }
});
