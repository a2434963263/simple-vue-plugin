/**
 * 通用工具函数模块
 * 提供常用的日期处理等工具方法
 */

/**
 * 格式化日期为指定格式的字符串
 * 
 * @param date 日期对象、时间戳或日期字符串
 * @param format 格式化模板，支持的占位符：
 *   - yyyy: 四位数年份
 *   - MM: 两位数月份
 *   - dd: 两位数日期
 *   - HH: 两位数小时（24小时制）
 *   - mm: 两位数分钟
 *   - ss: 两位数秒数
 *   - q: 季度
 *   - S: 毫秒
 * @returns 格式化后的日期字符串，无效日期返回空字符串
 * 
 * @example
 * formatDate(new Date(), 'yyyy-MM-dd HH:mm:ss') // '2024-01-15 10:30:45'
 * formatDate(1705312245000, 'yyyy/MM/dd') // '2024/01/15'
 */
export function formatDate(date: string | number | Date, format: string = 'yyyy-MM-dd'): string {
  if (!date) return ''
  
  const d = new Date(date as string)
  
  if (isNaN(d.getTime())) return ''
  
  const o: Record<string, number> = {
    'M+': d.getMonth() + 1,
    'd+': d.getDate(),
    'H+': d.getHours(),
    'm+': d.getMinutes(),
    's+': d.getSeconds(),
    'q+': Math.floor((d.getMonth() + 3) / 3),
    'S': d.getMilliseconds()
  }
  
  if (/(y+)/.test(format)) {
    format = format.replace(RegExp.$1, (d.getFullYear() + '').substr(4 - RegExp.$1.length))
  }
  
  for (const k in o) {
    if (new RegExp('(' + k + ')').test(format)) {
      format = format.replace(
        RegExp.$1,
        RegExp.$1.length === 1 ? String(o[k]) : ('00' + o[k]).substr(('' + o[k]).length)
      )
    }
  }
  
  return format
}
