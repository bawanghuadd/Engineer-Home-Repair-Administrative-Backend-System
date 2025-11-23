import request from '@/utils/request'

/**
 * 平台发布订单
 * @param {Object} data 订单信息
 * @returns {Promise}
 */
export function publishOrder(data) {
  return request({
    url: '/platform/orders',
    method: 'post',
    data
  })
}

/**
 * 获取投诉列表
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getComplaintList(params) {
  return request({
    url: '/platform/complaints',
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
    url: `/platform/complaints/${id}/handle`,
    method: 'post',
    data
  })
}

/**
 * 获取系统消息列表
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getSystemMessageList(params) {
  return request({
    url: '/platform/system-messages',
    method: 'get',
    params
  })
}

/**
 * 发布系统消息
 * @param {Object} data 消息信息
 * @returns {Promise}
 */
export function publishSystemMessage(data) {
  return request({
    url: '/platform/system-messages',
    method: 'post',
    data
  })
}

/**
 * 获取平台公告列表
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getAnnouncementList(params) {
  return request({
    url: '/platform/announcements',
    method: 'get',
    params
  })
}

/**
 * 创建平台公告
 * @param {Object} data 公告信息
 * @returns {Promise}
 */
export function createAnnouncement(data) {
  return request({
    url: '/platform/announcements',
    method: 'post',
    data
  })
}

/**
 * 更新平台公告
 * @param {String|Number} id 公告ID
 * @param {Object} data 公告信息
 * @returns {Promise}
 */
export function updateAnnouncement(id, data) {
  return request({
    url: `/platform/announcements/${id}`,
    method: 'put',
    data
  })
}

/**
 * 删除平台公告
 * @param {String|Number} id 公告ID
 * @returns {Promise}
 */
export function deleteAnnouncement(id) {
  return request({
    url: `/platform/announcements/${id}`,
    method: 'delete'
  })
}

/**
 * 获取帮助中心内容
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getHelpCenterList(params) {
  return request({
    url: '/platform/help-center',
    method: 'get',
    params
  })
}

/**
 * 创建帮助内容
 * @param {Object} data 帮助内容
 * @returns {Promise}
 */
export function createHelpContent(data) {
  return request({
    url: '/platform/help-center',
    method: 'post',
    data
  })
}

/**
 * 更新帮助内容
 * @param {String|Number} id 内容ID
 * @param {Object} data 帮助内容
 * @returns {Promise}
 */
export function updateHelpContent(id, data) {
  return request({
    url: `/platform/help-center/${id}`,
    method: 'put',
    data
  })
}

/**
 * 删除帮助内容
 * @param {String|Number} id 内容ID
 * @returns {Promise}
 */
export function deleteHelpContent(id) {
  return request({
    url: `/platform/help-center/${id}`,
    method: 'delete'
  })
}

/**
 * 获取系统配置
 * @returns {Promise}
 */
export function getSystemSettings() {
  return request({
    url: '/platform/settings',
    method: 'get'
  })
}

/**
 * 更新系统配置
 * @param {Object} data 配置信息
 * @returns {Promise}
 */
export function updateSystemSettings(data) {
  return request({
    url: '/platform/settings',
    method: 'put',
    data
  })
}

