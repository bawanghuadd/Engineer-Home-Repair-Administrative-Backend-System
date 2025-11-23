import dayjs from 'dayjs'

/**
 * 格式化日期
 * @param {Date|String|Number} date 日期
 * @param {String} format 格式
 * @returns {String}
 */
export function formatDate(date, format = 'YYYY-MM-DD HH:mm:ss') {
  if (!date) return ''
  return dayjs(date).format(format)
}

/**
 * 格式化金额
 * @param {Number} amount 金额
 * @returns {String}
 */
export function formatMoney(amount) {
  if (amount === null || amount === undefined) return '¥0.00'
  return '¥' + Number(amount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')
}

/**
 * 防抖函数
 * @param {Function} func 函数
 * @param {Number} wait 等待时间
 * @returns {Function}
 */
export function debounce(func, wait = 500) {
  let timeout
  return function (...args) {
    clearTimeout(timeout)
    timeout = setTimeout(() => {
      func.apply(this, args)
    }, wait)
  }
}

/**
 * 节流函数
 * @param {Function} func 函数
 * @param {Number} wait 等待时间
 * @returns {Function}
 */
export function throttle(func, wait = 500) {
  let previous = 0
  return function (...args) {
    const now = Date.now()
    if (now - previous > wait) {
      func.apply(this, args)
      previous = now
    }
  }
}

/**
 * 深拷贝
 * @param {Object} obj 对象
 * @returns {Object}
 */
export function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj
  if (obj instanceof Date) return new Date(obj)
  if (obj instanceof Array) return obj.map(item => deepClone(item))
  
  const cloneObj = {}
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      cloneObj[key] = deepClone(obj[key])
    }
  }
  return cloneObj
}

/**
 * 生成唯一ID
 * @returns {String}
 */
export function generateId() {
  return Math.random().toString(36).substr(2, 9) + Date.now().toString(36)
}

/**
 * 下载文件
 * @param {String} url 文件地址
 * @param {String} filename 文件名
 */
export function downloadFile(url, filename) {
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
}

/**
 * 导出Excel
 * @param {Array} data 数据
 * @param {String} filename 文件名
 */
export function exportExcel(data, filename = 'export.xlsx') {
  // 这里需要配合后端接口实现
  console.log('导出Excel:', data, filename)
}

/**
 * 获取订单状态文本
 * @param {String} status 状态
 * @returns {String}
 */
export function getOrderStatusText(status) {
  const statusMap = {
    pending_quote_review: '待审核(报价)',
    pending_payment: '待付款',
    paid: '已付款',
    pending: '待接单',
    accepting: '接单中',
    accepted: '已接单',
    communicating: '沟通中',
    processing: '维修中',
    pending_review: '待审核(完工)',
    completed: '已完成',
    cancelled: '已取消',
    refunded: '已退款'
  }
  return statusMap[status] || '未知'
}

/**
 * 获取订单状态类型
 * @param {String} status 状态
 * @returns {String}
 */
export function getOrderStatusType(status) {
  const typeMap = {
    pending_quote_review: 'warning',
    pending_payment: 'warning',
    paid: 'success',
    pending: 'warning',
    accepting: 'primary',
    accepted: 'primary',
    communicating: 'primary',
    processing: 'primary',
    pending_review: 'warning',
    completed: 'success',
    cancelled: 'info',
    refunded: 'danger'
  }
  return typeMap[status] || 'info'
}

/**
 * 获取工程师状态文本
 * @param {String} status 状态
 * @returns {String}
 */
export function getEngineerStatusText(status) {
  const statusMap = {
    active: '在职',
    inactive: '离职',
    suspended: '停用'
  }
  return statusMap[status] || '未知'
}

/**
 * 获取客户标签文本
 * @param {String} tag 标签
 * @returns {String}
 */
export function getCustomerTagText(tag) {
  const tagMap = {
    new: '新客',
    regular: '老客',
    vip: '高价值'
  }
  return tagMap[tag] || ''
}

/**
 * 获取客户标签类型
 * @param {String} tag 标签
 * @returns {String}
 */
export function getCustomerTagType(tag) {
  const typeMap = {
    new: 'success',
    regular: 'primary',
    vip: 'danger'
  }
  return typeMap[tag] || 'info'
}

