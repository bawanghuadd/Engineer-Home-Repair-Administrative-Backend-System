import request from '@/utils/request'

/**
 * 获取客户列表
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getCustomerList(params) {
  return request({
    url: '/customers',
    method: 'get',
    params
  })
}

/**
 * 获取客户详情
 * @param {String|Number} id 客户ID
 * @returns {Promise}
 */
export function getCustomerDetail(id) {
  return request({
    url: `/customers/${id}`,
    method: 'get'
  })
}

/**
 * 创建客户
 * @param {Object} data 客户信息
 * @returns {Promise}
 */
export function createCustomer(data) {
  return request({
    url: '/customers',
    method: 'post',
    data
  })
}

/**
 * 更新客户
 * @param {String|Number} id 客户ID
 * @param {Object} data 客户信息
 * @returns {Promise}
 */
export function updateCustomer(id, data) {
  return request({
    url: `/customers/${id}`,
    method: 'put',
    data
  })
}

/**
 * 删除客户
 * @param {String|Number} id 客户ID
 * @returns {Promise}
 */
export function deleteCustomer(id) {
  return request({
    url: `/customers/${id}`,
    method: 'delete'
  })
}

/**
 * 设置客户标签
 * @param {String|Number} id 客户ID
 * @param {Array} tags 标签
 * @returns {Promise}
 */
export function setCustomerTags(id, tags) {
  return request({
    url: `/customers/${id}/tags`,
    method: 'put',
    data: { tags }
  })
}

/**
 * 获取客户投诉列表
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getComplaintList(params) {
  return request({
    url: '/complaints',
    method: 'get',
    params
  })
}

/**
 * 处理投诉
 * @param {String|Number} id 投诉ID
 * @param {Object} data 处理信息
 * @returns {Promise}
 */
export function handleComplaint(id, data) {
  return request({
    url: `/complaints/${id}/handle`,
    method: 'post',
    data
  })
}

/**
 * 获取客户统计
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getCustomerStats(params) {
  return request({
    url: '/customers/stats',
    method: 'get',
    params
  })
}

