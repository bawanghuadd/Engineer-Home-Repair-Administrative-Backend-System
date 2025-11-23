/**
 * 全局指令注册
 */

import permission from './permission'

export default {
  install(app) {
    // 注册权限指令
    app.directive('permission', permission)
  }
}

