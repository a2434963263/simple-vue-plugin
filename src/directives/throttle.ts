/**
 * v-throttle 全局指令
 * 用于限制事件触发频率，实现节流效果
 * 
 * 使用方式：
 * <button v-throttle:1000="handleClick">点击</button>
 * 
 * 参数说明：
 * - arg: 节流间隔时间（毫秒），默认 1000ms
 * - value: 事件处理函数
 * 
 * 原理：记录上次触发时间，只有当当前时间与上次触发时间的差值
 * 大于等于节流间隔时才执行处理函数
 */

import type { Directive } from 'vue'

const throttle: Directive = {
  /**
   * 指令挂载钩子
   * 在元素被插入到 DOM 时绑定点击事件
   * @param el 绑定指令的 DOM 元素
   * @param binding 指令绑定对象，包含 arg（间隔时间）和 value（处理函数）
   */
  mounted(el: HTMLElement, binding) {
    const delay = parseInt(binding.arg) || 1000
    const handler = binding.value
    let lastTime = 0

    el.addEventListener('click', () => {
      const now = Date.now()
      if (now - lastTime >= delay) {
        lastTime = now
        handler()
      }
    })
  }
}

export default throttle
