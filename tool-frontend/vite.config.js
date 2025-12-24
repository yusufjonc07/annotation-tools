import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@make-sense': path.resolve(__dirname, 'src/modules/make-sense/src'),
      // Stub AI dependencies - remove these if you install the actual packages
      'yolov5js': path.resolve(__dirname, 'src/modules/make-sense/stubs/ai-stub.js'),
      '@tensorflow-models/posenet': path.resolve(__dirname, 'src/modules/make-sense/stubs/ai-stub.js'),
      '@tensorflow-models/coco-ssd': path.resolve(__dirname, 'src/modules/make-sense/stubs/ai-stub.js'),
    },
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json']
  },
  css: {
    preprocessorOptions: {
      scss: {
        charset: false
      }
    }
  }
})
