/**
 * Vue 插件入口文件
 * 导出插件默认实例和所有工具函数、指令
 * 
 * 使用方式：
 * import SimpleVuePlugin from 'simple-vue-plugin'
 * app.use(SimpleVuePlugin)
 */

import type { App, Plugin } from 'vue'
import * as directives from './directives'
import * as utils from './utils'
import * as components from './components'

export * from './utils'
export * from './directives'
export * from './components'

const SimpleVuePlugin: Plugin = {
  /**
   * 插件安装方法
   * 自动注册所有全局指令和组件到 Vue 应用
   * @param app Vue 应用实例
   */
  install(app: App) {
    for (const [name, directive] of Object.entries(directives)) {
      app.directive(name, directive)
    }
    
    for (const [name, component] of Object.entries(components)) {
      app.component(name, component)
    }
  }
}

export default SimpleVuePlugin
