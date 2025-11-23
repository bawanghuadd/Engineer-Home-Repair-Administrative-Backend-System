import { defineStore } from 'pinia'
import { login, logout, getUserInfo } from '@/api/auth'
import router from '@/router'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: localStorage.getItem('token') || '',
    userInfo: null,
    permissions: []
  }),

  getters: {
    isLoggedIn: (state) => !!state.token,
    username: (state) => state.userInfo?.username || '',
    role: (state) => state.userInfo?.role || '',
    avatar: (state) => state.userInfo?.avatar || ''
  },

  actions: {
    // 登录 - 使用模拟数据
    async login(loginForm) {
      // 模拟登录,不调用真实API
      return new Promise((resolve) => {
        setTimeout(() => {
          const mockToken = 'mock-token-' + Date.now()
          this.token = mockToken
          localStorage.setItem('token', mockToken)
          
          // 模拟用户信息和权限
          const role = loginForm.username === 'admin' ? '管理员' : 
                       loginForm.username === 'operator' ? '运营' : '财务'
          
          this.userInfo = {
            username: loginForm.username,
            role: role,
            avatar: ''
          }
          
          // 根据角色设置权限
          if (loginForm.username === 'admin') {
            // 管理员拥有所有权限
            this.permissions = [
              111, 112, 113, 121, 122, 123, 131, 132, 133, 141, 142, 143,
              211, 212, 213, 221, 222, 223, 231, 232, 233,
              311, 312, 313, 321, 322, 323,
              411, 412, 413, 421, 422, 423,
              511, 512, 513, 521, 522, 523, 531, 532, 533, 541, 542, 543,
              611, 612, 613, 621, 622, 623, 631, 632, 633
            ]
          } else if (loginForm.username === 'operator') {
            // 运营人员权限
            this.permissions = [
              111, 112, 121, 122, 131, 132,
              211, 212, 221, 222,
              311, 312, 321, 322,
              511, 512, 521, 522
            ]
          } else {
            // 财务人员权限
            this.permissions = [111, 112, 521, 522, 523]
          }
          
          // 保存用户信息和权限到localStorage
          localStorage.setItem('userInfo', JSON.stringify(this.userInfo))
          localStorage.setItem('permissions', JSON.stringify(this.permissions))
          
          resolve({ code: 200, data: { token: mockToken } })
        }, 500)
      })
    },

    // 获取用户信息 - 使用模拟数据
    async getUserInfo() {
      // 如果已有用户信息,直接返回
      if (this.userInfo) {
        return Promise.resolve({
          code: 200,
          data: {
            userInfo: this.userInfo,
            permissions: []
          }
        })
      }
      return Promise.resolve({
        code: 200,
        data: {
          userInfo: null,
          permissions: []
        }
      })
    },

    // 初始化用户信息
    async initUserInfo() {
      if (this.token && !this.userInfo) {
        // 从localStorage恢复用户信息和权限
        const savedUserInfo = localStorage.getItem('userInfo')
        const savedPermissions = localStorage.getItem('permissions')
        if (savedUserInfo) {
          this.userInfo = JSON.parse(savedUserInfo)
        }
        if (savedPermissions) {
          this.permissions = JSON.parse(savedPermissions)
        }
      }
    },

    // 登出 - 使用模拟数据
    async logout() {
      // 模拟登出,不调用真实API
      this.token = ''
      this.userInfo = null
      this.permissions = []
      localStorage.removeItem('token')
      localStorage.removeItem('userInfo')
      localStorage.removeItem('permissions')
      router.push('/login')
    },

    // 检查权限
    hasPermission(permission) {
      return this.permissions.includes(permission)
    }
  }
})

