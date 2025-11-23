/**
 * 权限指令
 * 用于控制页面元素的显示/隐藏
 * 
 * 使用方式:
 * v-permission="111" - 单个权限
 * v-permission="[111, 112]" - 多个权限（满足其一即可）
 * v-permission.all="[111, 112]" - 多个权限（需全部满足）
 */

import { useUserStore } from '@/stores/user'

export default {
  mounted(el, binding) {
    const { value, modifiers } = binding
    const userStore = useUserStore()
    const userPermissions = userStore.permissions || []

    if (!value) {
      return
    }

    let hasPermission = false

    if (Array.isArray(value)) {
      // 多个权限
      if (modifiers.all) {
        // 需要全部满足
        hasPermission = value.every(permission => userPermissions.includes(permission))
      } else {
        // 满足其一即可
        hasPermission = value.some(permission => userPermissions.includes(permission))
      }
    } else {
      // 单个权限
      hasPermission = userPermissions.includes(value)
    }

    if (!hasPermission) {
      // 没有权限，移除元素
      el.parentNode?.removeChild(el)
    }
  }
}

