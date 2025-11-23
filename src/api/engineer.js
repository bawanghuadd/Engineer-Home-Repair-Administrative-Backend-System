import request from '@/utils/request'

/**
 * 获取工程师列表
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getEngineerList(params) {
  return request({
    url: '/engineers',
    method: 'get',
    params
  })
}

/**
 * 获取工程师详情
 * @param {String|Number} id 工程师ID
 * @returns {Promise}
 */
export function getEngineerDetail(id) {
  return request({
    url: `/engineers/${id}`,
    method: 'get'
  })
}

/**
 * 创建工程师
 * @param {Object} data 工程师信息
 * @returns {Promise}
 */
export function createEngineer(data) {
  return request({
    url: '/engineers',
    method: 'post',
    data
  })
}

/**
 * 更新工程师
 * @param {String|Number} id 工程师ID
 * @param {Object} data 工程师信息
 * @returns {Promise}
 */
export function updateEngineer(id, data) {
  return request({
    url: `/engineers/${id}`,
    method: 'put',
    data
  })
}

/**
 * 删除工程师
 * @param {String|Number} id 工程师ID
 * @returns {Promise}
 */
export function deleteEngineer(id) {
  return request({
    url: `/engineers/${id}`,
    method: 'delete'
  })
}

/**
 * 审核工程师资质
 * @param {String|Number} id 工程师ID
 * @param {String} status 审核状态
 * @param {String} reason 审核原因
 * @returns {Promise}
 */
export function reviewEngineer(id, status, reason) {
  return request({
    url: `/engineers/${id}/review`,
    method: 'post',
    data: { status, reason }
  })
}

/**
 * 设置服务区域
 * @param {String|Number} id 工程师ID
 * @param {Array} areas 服务区域
 * @returns {Promise}
 */
export function setServiceAreas(id, areas) {
  return request({
    url: `/engineers/${id}/areas`,
    method: 'put',
    data: { areas }
  })
}

/**
 * 设置接单权限
 * @param {String|Number} id 工程师ID
 * @param {Boolean} canAccept 是否可接单
 * @returns {Promise}
 */
export function setAcceptPermission(id, canAccept) {
  return request({
    url: `/engineers/${id}/permission`,
    method: 'put',
    data: { canAccept }
  })
}

/**
 * 获取工程师绩效
 * @param {String|Number} id 工程师ID
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getEngineerPerformance(id, params) {
  return request({
    url: `/engineers/${id}/performance`,
    method: 'get',
    params
  })
}

/**
 * 获取工程师统计
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getEngineerStats(params) {
  return request({
    url: '/engineers/stats',
    method: 'get',
    params
  })
}

