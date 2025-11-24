import request from '@/utils/request'

/**
 * 获取订单列表
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getOrderList(params) {
  return request({
    url: '/orders',
    method: 'get',
    params
  })
}

/**
 * 获取订单详情
 * @param {String|Number} id 订单ID
 * @returns {Promise}
 */
export function getOrderDetail(id) {
  return request({
    url: `/orders/${id}`,
    method: 'get'
  })
}

/**
 * 创建订单
 * @param {Object} data 订单信息
 * @returns {Promise}
 */
export function createOrder(data) {
  return request({
    url: '/orders',
    method: 'post',
    data
  })
}

/**
 * 更新订单
 * @param {String|Number} id 订单ID
 * @param {Object} data 订单信息
 * @returns {Promise}
 */
export function updateOrder(id, data) {
  return request({
    url: `/orders/${id}`,
    method: 'put',
    data
  })
}

/**
 * 删除订单
 * @param {String|Number} id 订单ID
 * @returns {Promise}
 */
export function deleteOrder(id) {
  return request({
    url: `/orders/${id}`,
    method: 'delete'
  })
}

/**
 * 更新订单状态
 * @param {String|Number} id 订单ID
 * @param {String} status 状态
 * @returns {Promise}
 */
export function updateOrderStatus(id, status) {
  return request({
    url: `/orders/${id}/status`,
    method: 'put',
    data: { status }
  })
}

/**
 * 分配工程师
 * @param {String|Number} id 订单ID
 * @param {String|Number} engineerId 工程师ID
 * @returns {Promise}
 */export function auditOrder(orderId, data) {
  return request({
    url: `/engineer/order/audit`,
    method: 'post',
    data: {
      orderId,
      ...data
    }
  })
}

/**
 * 工程师/管理员获取订单详情
 * @param {String|Number} id 订单ID
 * @returns {Promise}
 */
export function getEngineerOrderDetail(id) {
  return request({
    url: `/engineer/order/orders/${id}`,
    method: 'get'
  })
}
export function assignEngineer(id, engineerId) {
  return request({
    url: `/orders/${id}/assign`,
    method: 'post',
    data: { engineerId }
  })
}

/**
 * 获取订单统计
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getOrderStats(params) {
  return request({
    url: '/orders/stats',
    method: 'get',
    params
  })
}

/**
 * 导出订单
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function exportOrders(params) {
  return request({
    url: '/orders/export',
    method: 'get',
    params,
    responseType: 'blob'
  })
}

/**
 * 平台管理员获取订单列表（带筛选）
 * @param {Object} data 查询参数(OrderQueryDTO)
 * @param {String} [data.orderNo] - 订单号
 * @param {Number} [data.orderType] - 订单类型: 1-项目型 2-服务型
 * @param {Number} [data.status] - 订单状态: 1-待付款 2-待接单 3-已接单 4-已签约 5-服务中 6-待验收 7-待验收 8-已完成 9-售后中 10-已取消
 * @param {String} [data.estimatedDurationStart] - 预计工期开始时间 (格式: yyyy-MM-dd HH:mm:ss)
 * @param {String} [data.estimatedDurationEnd] - 预计工期结束时间 (格式: yyyy-MM-dd HH:mm:ss)
 * @param {String} [data.customerName] - 客户姓名
 * @param {Number} [data.pageNum] - 页码 (默认: 1)
 * @param {Number} [data.pageSize] - 每页数量 (默认: 10)
 * @returns {Promise}
 */
export function getOrdersListByAdmin(data) {
  return request({
    url: '/engineer/order/orders/list',
    method: 'post',
    data
  })
}

/**
 * 工程师审核订单
 * @param {String|Number} orderId 订单ID
 * @param {Object} data 审核数据
 * @param {Number} data.auditResult 审核结果 1-通过 2-驳回
 * @param {String} data.auditRemark 审核备注
 * 
 * @returns {Promise}
 */
export function auditOrder(orderId, data) {
  return request({
    url: `/engineer/order/audit`,
    method: 'post',
    data: {
      orderId,
      ...data
    }
  })
}
