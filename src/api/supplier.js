import request from '@/utils/request'

/**
 * 获取供应商列表
 * @param {Object} params 查询参数
 * @returns {Promise}
 */
export function getSupplierList(params) {
  return request({
    url: '/suppliers',
    method: 'get',
    params
  })
}

/**
 * 获取供应商详情
 * @param {String|Number} id 供应商ID
 * @returns {Promise}
 */
export function getSupplierDetail(id) {
  return request({
    url: `/suppliers/${id}`,
    method: 'get'
  })
}

/**
 * 审核供应商申请
 * @param {String|Number} id 供应商ID
 * @param {Object} data 审核信息
 * @returns {Promise}
 */
export function reviewSupplier(id, data) {
  return request({
    url: `/suppliers/${id}/review`,
    method: 'post',
    data
  })
}

/**
 * 更新供应商状态
 * @param {String|Number} id 供应商ID
 * @param {Number} status 状态 1-启用 0-禁用
 * @returns {Promise}
 */
export function updateSupplierStatus(id, status) {
  return request({
    url: `/suppliers/${id}/status`,
    method: 'put',
    data: { status }
  })
}

/**
 * 获取供应商管理员列表
 * @param {String|Number} supplierId 供应商ID
 * @returns {Promise}
 */
export function getSupplierAdmins(supplierId) {
  return request({
    url: `/suppliers/${supplierId}/admins`,
    method: 'get'
  })
}

/**
 * 添加供应商管理员
 * @param {String|Number} supplierId 供应商ID
 * @param {Object} data 管理员信息
 * @returns {Promise}
 */
export function addSupplierAdmin(supplierId, data) {
  return request({
    url: `/suppliers/${supplierId}/admins`,
    method: 'post',
    data
  })
}

/**
 * 删除供应商管理员
 * @param {String|Number} supplierId 供应商ID
 * @param {String|Number} adminId 管理员ID
 * @returns {Promise}
 */
export function deleteSupplierAdmin(supplierId, adminId) {
  return request({
    url: `/suppliers/${supplierId}/admins/${adminId}`,
    method: 'delete'
  })
}

