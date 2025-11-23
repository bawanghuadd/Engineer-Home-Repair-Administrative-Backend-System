import request from '@/utils/request'

/**
 * 获取客服会话列表
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getConversationList(params) {
  return request({
    url: '/customer-service/conversations',
    method: 'get',
    params
  })
}

/**
 * 获取会话消息记录
 * @param {String|Number} conversationId 会话ID
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getMessages(conversationId, params) {
  return request({
    url: `/customer-service/conversations/${conversationId}/messages`,
    method: 'get',
    params
  })
}

/**
 * 发送消息
 * @param {String|Number} conversationId 会话ID
 * @param {Object} data 消息内容
 * @returns {Promise}
 */
export function sendMessage(conversationId, data) {
  return request({
    url: `/customer-service/conversations/${conversationId}/messages`,
    method: 'post',
    data
  })
}

/**
 * 获取工单列表
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getTicketList(params) {
  return request({
    url: '/customer-service/tickets',
    method: 'get',
    params
  })
}

/**
 * 创建工单
 * @param {Object} data 工单信息
 * @returns {Promise}
 */
export function createTicket(data) {
  return request({
    url: '/customer-service/tickets',
    method: 'post',
    data
  })
}

/**
 * 更新工单状态
 * @param {String|Number} id 工单ID
 * @param {Object} data 更新信息
 * @returns {Promise}
 */
export function updateTicket(id, data) {
  return request({
    url: `/customer-service/tickets/${id}`,
    method: 'put',
    data
  })
}

/**
 * 关闭工单
 * @param {String|Number} id 工单ID
 * @returns {Promise}
 */
export function closeTicket(id) {
  return request({
    url: `/customer-service/tickets/${id}/close`,
    method: 'post'
  })
}

