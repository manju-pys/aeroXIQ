import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Main app aliases
      '@': path.resolve(__dirname, './src'),
      
      // AOG project aliases
      '@/components': path.resolve(__dirname, './src/projects/aog/components'),
      '@/components/ui': path.resolve(__dirname, './src/projects/aog/components/ui'),
      '@/components/aog': path.resolve(__dirname, './src/projects/aog/components/aog'),
      '@/components/dashboard': path.resolve(__dirname, './src/projects/aog/components/dashboard'),
      '@/components/layout': path.resolve(__dirname, './src/projects/aog/components/layout'),
      '@/components/modals': path.resolve(__dirname, './src/projects/aog/components/modals'),
      '@/data': path.resolve(__dirname, './src/projects/aog/data'),
      '@/lib': path.resolve(__dirname, './src/projects/aog/lib'),
      '@/hooks': path.resolve(__dirname, './src/projects/aog/hooks'),
      '@/stores': path.resolve(__dirname, './src/projects/aog/stores'),
      '@/pages': path.resolve(__dirname, './src/projects/aog/pages'),
      
      // RFQS project aliases (separate namespace)
      '@rfqs/components': path.resolve(__dirname, './src/projects/rfqs/components'),
      '@rfqs/data': path.resolve(__dirname, './src/projects/rfqs/data'),
      '@rfqs/lib': path.resolve(__dirname, './src/projects/rfqs/lib'),
      '@rfqs/hooks': path.resolve(__dirname, './src/projects/rfqs/hooks'),
      '@rfqs/stores': path.resolve(__dirname, './src/projects/rfqs/stores'),
      '@rfqs/pages': path.resolve(__dirname, './src/projects/rfqs/pages'),
    }
  },
   server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
})