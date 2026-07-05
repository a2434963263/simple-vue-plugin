/**
 * Vite 构建配置文件
 * 配置 npm 插件的构建输出格式和入口
 */

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js'

export default defineConfig({
  /**
   * 插件配置
   * 使用 @vitejs/plugin-vue 支持 Vue 单文件组件
   * 使用 vite-plugin-css-injected-by-js 将 CSS 内联到 JS 文件中
   */
  plugins: [vue(), cssInjectedByJsPlugin()],
  
  /**
   * 构建配置
   * 使用 lib 模式打包为 npm 插件
   */
  build: {
    lib: {
      /**
       * 入口文件路径
       */
      entry: resolve(__dirname, 'src/index.ts'),
      /**
       * 全局变量名称（用于 UMD/IIFE 格式）
       */
      name: 'SimpleVuePlugin',
      /**
       * 输出文件名格式
       */
      fileName: (format) => `simple-vue-plugin.${format}.js`,
      /**
       * 输出格式：ES Module、CommonJS 和 UMD（支持 CDN 引入）
       */
      formats: ['es', 'cjs', 'umd']
    },
    /**
     * Rollup 配置
     */
    rollupOptions: {
      /**
       * 外部依赖，不打包进产物（由使用者提供）
       */
      external: ['vue'],
      output: {
        /**
         * 导出模式：named（支持 named export 和 default export）
         */
        exports: 'named',
        /**
         * 全局变量映射（用于 CDN 方式引入）
         */
        globals: {
          vue: 'Vue'
        }
      }
    }
  }
})
