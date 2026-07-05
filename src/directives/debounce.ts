/**
 * v-debounce 全局指令
 * 用于防止事件频繁触发，实现防抖效果
 * 
 * 使用方式：
 * <button v-debounce:500="handleClick">点击</button>
 * 
 * 参数说明：
 * - arg: 防抖延迟时间（毫秒），默认 500ms
 * - value: 事件处理函数
 * 
 * 原理：每次触发事件时清除上一次的定时器，
 * 重新设置定时器，延迟执行处理函数
 */

import type { Directive } from 'vue'

const debounce: Directive = {
  /**
   * 指令挂载钩子
   * 在元素被插入到 DOM 时绑定点击事件
   * @param el 绑定指令的 DOM 元素
   * @param binding 指令绑定对象，包含 arg（延迟时间）和 value（处理函数）
   */
  mounted(el: HTMLElement, binding) {
    const delay = parseInt(binding.arg) || 500
    const handler = binding.value
    let timer: ReturnType<typeof setTimeout> | null = null

    el.addEventListener('click', () => {
      if (timer) clearTimeout(timer)
      timer = setTimeout(() => {
        handler()
      }, delay)
    })
  }
}

export default debounce
