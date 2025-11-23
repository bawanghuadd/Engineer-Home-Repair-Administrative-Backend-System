import request from './request'
import { uploadURL } from '@/config'

/**
 * 上传文件
 * @param {File|FormData} file 文件或FormData对象
 * @param {Object} options 上传选项 { onUploadProgress, headers }
 * @returns {Promise}
 */
export function uploadFile(file, options = {}) {
  const formData = new FormData()
  
  // 如果传入的是File对象，需要包装成FormData
  if (file instanceof File) {
    formData.append('file', file)
  } else if (file instanceof FormData) {
    // 如果已经是FormData，直接使用
    Object.assign(formData, file)
  } else {
    throw new Error('文件参数必须是File或FormData对象')
  }
  
  return request({
    url: uploadURL,
    method: 'post',
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data',
      ...options.headers
    },
    onUploadProgress: options.onUploadProgress
  })
}

/**
 * 获取上传URL（用于Element Plus的upload组件）
 * @returns {String} 上传接口URL
 */
export function getUploadUrl() {
  return uploadURL
}

