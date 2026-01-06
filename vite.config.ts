import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue({
      // Vue插件配置
      hmr: true, // 确保启用HMR
      template: {
        compilerOptions: {
          // Vue模板编译选项
        }
      }
    })
  ],
  resolve:{
    alias:{
      '@': path.resolve(__dirname,'src')
    }
  },
  server: {
    port: 5174,
    host: true, // 允许外部访问
    hmr: {
      overlay: true, // 显示错误覆盖层
      port: 24678 // HMR WebSocket端口
    },
    watch: {
      usePolling: true, // 使用轮询模式
      ignored: ['!**/node_modules/**'] // 忽略node_modules
    }
  },
  optimizeDeps: {
    include: ['vue', 'vue-router', 'pinia', 'element-plus']
  },
  build: {
    target: 'es2015'
  }
})
