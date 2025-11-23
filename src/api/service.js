import request from '@/utils/request'

/**
 * 获取服务分类列表
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getServiceCategoryList(params) {
  return request({
    url: '/service-categories',
    method: 'get',
    params
  })
}

/**
 * 创建服务分类
 * @param {Object} data 分类信息
 * @returns {Promise}
 */
export function createServiceCategory(data) {
  return request({
    url: '/service-categories',
    method: 'post',
    data
  })
}

/**
 * 更新服务分类
 * @param {String|Number} id 分类ID
 * @param {Object} data 分类信息
 * @returns {Promise}
 */
export function updateServiceCategory(id, data) {
  return request({
    url: `/service-categories/${id}`,
    method: 'put',
    data
  })
}

/**
 * 删除服务分类
 * @param {String|Number} id 分类ID
 * @returns {Promise}
 */
export function deleteServiceCategory(id) {
  return request({
    url: `/service-categories/${id}`,
    method: 'delete'
  })
}

/**
 * 获取服务项目列表
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getServiceItemList(params) {
  return request({
    url: '/service-items',
    method: 'get',
    params
  })
}

/**
 * 创建服务项目
 * @param {Object} data 项目信息
 * @returns {Promise}
 */
export function createServiceItem(data) {
  return request({
    url: '/service-items',
    method: 'post',
    data
  })
}

/**
 * 更新服务项目
 * @param {String|Number} id 项目ID
 * @param {Object} data 项目信息
 * @returns {Promise}
 */
export function updateServiceItem(id, data) {
  return request({
    url: `/service-items/${id}`,
    method: 'put',
    data
  })
}

/**
 * 删除服务项目
 * @param {String|Number} id 项目ID
 * @returns {Promise}
 */
export function deleteServiceItem(id) {
  return request({
    url: `/service-items/${id}`,
    method: 'delete'
  })
}

/**
 * 获取服务流程配置
 * @returns {Promise}
 */
export function getServiceFlow() {
  return request({
    url: '/service-flow',
    method: 'get'
  })
}

/**
 * 更新服务流程配置
 * @param {Object} data 流程配置
 * @returns {Promise}
 */
export function updateServiceFlow(data) {
  return request({
    url: '/service-flow',
    method: 'put',
    data
  })
}

