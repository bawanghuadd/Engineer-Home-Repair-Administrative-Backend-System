import request from '@/utils/request'

/**
 * 获取首页统计数据
 * @returns {Promise}
 */
export function getDashboardStats() {
  return request({
    url: '/statistics/dashboard',
    method: 'get'
  })
}

/**
 * 获取订单趋势数据
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getOrderTrend(params) {
  return request({
    url: '/statistics/order-trend',
    method: 'get',
    params
  })
}

/**
 * 获取营收趋势数据
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getRevenueTrend(params) {
  return request({
    url: '/statistics/revenue-trend',
    method: 'get',
    params
  })
}

/**
 * 获取工程师绩效排行
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getEngineerRanking(params) {
  return request({
    url: '/statistics/engineer-ranking',
    method: 'get',
    params
  })
}

/**
 * 获取客户来源分析
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getCustomerSource(params) {
  return request({
    url: '/statistics/customer-source',
    method: 'get',
    params
  })
}

/**
 * 获取服务满意度统计
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getSatisfactionStats(params) {
  return request({
    url: '/statistics/satisfaction',
    method: 'get',
    params
  })
}

/**
 * 获取服务分类统计
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getServiceCategoryStats(params) {
  return request({
    url: '/statistics/service-category',
    method: 'get',
    params
  })
}

