/**
 * v-focus 全局指令
 * 用于自动聚焦到表单输入元素
 * 
 * 使用方式：
 * <input v-focus />
 * 
 * 原理：在元素挂载到 DOM 后自动调用 focus() 方法
 */

import type { Directive } from 'vue'

const focus: Directive = {
  /**
   * 指令挂载钩子
   * 在元素被插入到 DOM 时触发
   * @param el 绑定指令的 DOM 元素
   */
  mounted(el: HTMLElement) {
    el.focus()
  }
}

export default focus
