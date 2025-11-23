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
 */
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
 * @param {Object} data 查询参数
 * @param {String} [data.createBy] - 创建者
 * @param {String} [data.createTime] - 创建时间
 * @param {String} [data.updateBy] - 更新者
 * @param {String} [data.updateTime] - 更新时间
 * @param {String} [data.remark] - 备注
 * @param {String} [data.params_key_key] - 参数key
 * @param {Number} [data.id] - 订单ID
 * @param {String} [data.orderNo] - 订单号
 * @param {Number} [data.orderType] - 订单类型: 1-项目型 2-服务型
 * @param {Number} [data.serviceType] - 服务类型: 1-集成服务 2-售后问题 3-售后工程 4-团队
 * @param {String} [data.serviceItems] - 服务项目 (JSON数组)
 * @param {Number} [data.customerId] - 客户ID
 * @param {Number} [data.engineerId] - 工程师ID
 * @param {Number} [data.providerId] - 服务商ID
 * @param {Number} [data.serviceMode] - 服务方式: 1-线上 2-线下
 * @param {String} [data.serviceTime] - 期望服务时间
 * @param {String} [data.estimatedDuration] - 预计工期
 * @param {String} [data.serviceAddress] - 服务地址
 * @param {String} [data.serviceProvince] - 服务省份
 * @param {String} [data.serviceCity] - 服务城市
 * @param {String} [data.serviceDistrict] - 服务区县
 * @param {String} [data.serviceLongitude] - 服务地址经度
 * @param {String} [data.serviceLatitude] - 服务地址纬度
 * @param {String} [data.budgetAmount] - 预算金额
 * @param {String} [data.actualAmount] - 实际金额
 * @param {String} [data.extraAmount] - 额外费用
 * @param {String} [data.totalAmount] - 订单总金额
 * @param {String} [data.platformFee] - 平台服务费
 * @param {String} [data.paymentFee] - 支付手续费
 * @param {String} [data.settlementAmount] - 结算金额
 * @param {String} [data.requirement] - 需求说明
 * @param {Number} [data.publishMode] - 发布模式: 1-公开 2-指定
 * @param {Number} [data.initiatorType] - 发起方类型: 1-客户发起 2-平台发起
 * @param {Number} [data.initiatorId] - 发起人ID
 * @param {Number} [data.isDraft] - 是否草稿: 0-否 1-是
 * @param {Number} [data.status] - 订单状态: 1-待付款 2-待接单 3-已接单 4-已签约 5-服务中 6-待验收 7-待验收 8-已完成 9-售后中 10-已取消
 * @param {String} [data.cancelReason] - 取消原因
 * @param {Number} [data.cancelBy] - 取消人ID
 * @param {String} [data.cancelledAt] - 取消时间
 * @param {String} [data.signedAt] - 签约时间
 * @param {String} [data.startedAt] - 开始服务时间
 * @param {String} [data.completedAt] - 完成时间
 * @param {String} [data.acceptedAt] - 客户确认时间
 * @param {String} [data.verifiedAt] - 验收时间
 * @param {String} [data.settledAt] - 结算时间
 * @param {Number} [data.auditType] - 审核类型: 1-服务商审核 2-平台审核
 * @param {Number} [data.auditorId] - 审核人ID
 * @param {Number} [data.auditResult] - 审核结果: 1-通过 2-拒绝
 * @param {String} [data.auditRemark] - 审核备注
 * @param {String} [data.auditedAt] - 审核时间
 * @param {String} [data.createdAt] - 创建时间
 * @param {String} [data.updatedAt] - 更新时间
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
