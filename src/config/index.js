/**
 * 应用配置
 * 优先使用环境变量，如果没有则使用默认值
 */

// API 基础URL
export const baseURL = import.meta.env.VITE_API_BASE_URL || '/api'

// 文件上传URL
export const uploadURL = import.meta.env.VITE_UPLOAD_URL || '/api/upload'

// 后端服务器地址（开发环境代理用）
export const apiTarget = import.meta.env.VITE_API_TARGET || 'http://192.168.31.61:8080'

// 环境
export const isDevelopment = import.meta.env.DEV
export const isProduction = import.meta.env.PROD

