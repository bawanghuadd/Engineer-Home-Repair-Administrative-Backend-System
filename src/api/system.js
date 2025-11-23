import request from '@/utils/request'

/**
 * 获取角色列表
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getRoleList(params) {
  return request({
    url: '/roles',
    method: 'get',
    params
  })
}

/**
 * 创建角色
 * @param {Object} data 角色信息
 * @returns {Promise}
 */
export function createRole(data) {
  return request({
    url: '/roles',
    method: 'post',
    data
  })
}

/**
 * 更新角色
 * @param {String|Number} id 角色ID
 * @param {Object} data 角色信息
 * @returns {Promise}
 */
export function updateRole(id, data) {
  return request({
    url: `/roles/${id}`,
    method: 'put',
    data
  })
}

/**
 * 删除角色
 * @param {String|Number} id 角色ID
 * @returns {Promise}
 */
export function deleteRole(id) {
  return request({
    url: `/roles/${id}`,
    method: 'delete'
  })
}

/**
 * 获取权限树
 * @returns {Promise}
 */
export function getPermissionTree() {
  return request({
    url: '/permissions/tree',
    method: 'get'
  })
}

/**
 * 获取权限列表
 * @returns {Promise}
 */
export function getPermissionList() {
  return request({
    url: '/permissions',
    method: 'get'
  })
}

/**
 * 获取角色权限
 * @param {String|Number} roleId 角色ID
 * @returns {Promise}
 */
export function getRolePermissions(roleId) {
  return request({
    url: `/roles/${roleId}/permissions`,
    method: 'get'
  })
}

/**
 * 设置角色权限
 * @param {String|Number} roleId 角色ID
 * @param {Object} data 权限数据
 * @returns {Promise}
 */
export function setRolePermissions(roleId, data) {
  return request({
    url: `/roles/${roleId}/permissions`,
    method: 'post',
    data
  })
}

/**
 * 获取用户列表
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getUserList(params) {
  return request({
    url: '/users',
    method: 'get',
    params
  })
}

/**
 * 创建用户
 * @param {Object} data 用户信息
 * @returns {Promise}
 */
export function createUser(data) {
  return request({
    url: '/users',
    method: 'post',
    data
  })
}

/**
 * 更新用户
 * @param {String|Number} id 用户ID
 * @param {Object} data 用户信息
 * @returns {Promise}
 */
export function updateUser(id, data) {
  return request({
    url: `/users/${id}`,
    method: 'put',
    data
  })
}

/**
 * 删除用户
 * @param {String|Number} id 用户ID
 * @returns {Promise}
 */
export function deleteUser(id) {
  return request({
    url: `/users/${id}`,
    method: 'delete'
  })
}

/**
 * 获取通知模板列表
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getNotificationTemplateList(params) {
  return request({
    url: '/notification-templates',
    method: 'get',
    params
  })
}

/**
 * 更新通知模板
 * @param {String|Number} id 模板ID
 * @param {Object} data 模板信息
 * @returns {Promise}
 */
export function updateNotificationTemplate(id, data) {
  return request({
    url: `/notification-templates/${id}`,
    method: 'put',
    data
  })
}

/**
 * 获取系统配置
 * @returns {Promise}
 */
export function getSystemConfig() {
  return request({
    url: '/system/config',
    method: 'get'
  })
}

/**
 * 更新系统配置
 * @param {Object} data 配置信息
 * @returns {Promise}
 */
export function updateSystemConfig(data) {
  return request({
    url: '/system/config',
    method: 'put',
    data
  })
}

