import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Geliştirme: `npm run dev` → http://localhost:5173, API istekleri http://localhost:5080'e yönlendirilir.
// Yayın: `npm run build` → çıktı API'nin wwwroot klasörüne yazılır; API ile aynı adresten sunulur.
const api = 'http://localhost:5080'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: '../src/VerimApi/wwwroot',
    emptyOutDir: true,
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      output: {
        // Büyük kütüphaneler ayrı dosyada: uygulama değişince tarayıcı onları yeniden indirmez.
        manualChunks(id) {
          if (id.includes('node_modules/ag-grid')) return 'ag-grid'
          if (id.includes('node_modules/echarts') || id.includes('node_modules/zrender')) return 'echarts'
          if (id.includes('node_modules')) return 'vendor'
        },
      },
    },
  },
  server: {
    port: 5173,
    proxy: Object.fromEntries(['/rapor', '/giris', '/ben', '/gelistirme', '/saglik', '/openapi'].map(y => [y, api])),
  },
})
