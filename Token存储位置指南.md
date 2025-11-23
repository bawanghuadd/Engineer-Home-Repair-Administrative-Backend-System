# Token 存储位置指南

## 📋 目录
- [Token 保存在哪里](#token-保存在哪里)
- [完整的存储流程](#完整的存储流程)
- [Token 的读取和使用](#token-的读取和使用)
- [Token 的生命周期](#token-的生命周期)
- [代码示例](#代码示例)
- [最佳实践](#最佳实践)

---

## Token 保存在哪里

### ✅ 简单答案
**Token 保存在两个地方:**
1. **`localStorage`** - 浏览器本地存储 (持久化)
2. **Pinia Store** - 状态管理 (内存)

### 📍 具体位置

#### 1️⃣ **localStorage** (持久化存储)

```javascript
// 位置: 浏览器 localStorage
// 键名: 'token'
// 值: token 字符串

localStorage.setItem('token', token)      // 保存
localStorage.getItem('token')              // 读取
localStorage.removeItem('token')           // 删除
```

**为什么要存在 localStorage?**
- ✅ **持久化** - 页面刷新后仍然存在
- ✅ **跨标签页** - 同一域名下所有标签页共享
- ✅ **关闭浏览器后仍存在** - 直到手动清除或过期

#### 2️⃣ **Pinia Store** (内存存储)

```javascript
// 位置: src/stores/user.js
// 状态: state.token
// 用途: 运行时状态管理

state: () => ({
  token: localStorage.getItem('token') || '',  // 从 localStorage 读取
  // ...
})
```

**为什么要存在 Pinia Store?**
- ✅ **快速访问** - 比 localStorage 更快
- ✅ **响应式** - 状态变化自动更新视图
- ✅ **统一管理** - 集中的状态管理

---

## 完整的存储流程

### 🔄 Token 存储的完整流程

```
1. 用户登录
   ↓
2. 后端返回 token
   ↓
3. 保存到 localStorage (持久化)
   ↓
4. 保存到 Pinia Store (内存)
   ↓
5. 请求拦截器自动从 Store 读取 token
   ↓
6. 添加到请求头: Authorization: Bearer {token}
```

### 📝 实际代码位置

#### 位置 1: 登录时保存 Token

```javascript
// 文件: src/stores/user.js
// 函数: login()

async login(loginForm) {
  // 1. 调用登录接口 (或模拟登录)
  const mockToken = 'mock-token-' + Date.now()
  
  // 2. 保存到 Pinia Store
  this.token = mockToken
  
  // 3. 保存到 localStorage (持久化)
  localStorage.setItem('token', mockToken)  // 👈 这里保存到 localStorage
  
  // 4. 保存用户信息
  this.userInfo = { ... }
  
  return { code: 200, data: { token: mockToken } }
}
```

#### 位置 2: Store 初始化时读取 Token

```javascript
// 文件: src/stores/user.js
// 位置: state() 初始化

export const useUserStore = defineStore('user', {
  state: () => ({
    // 👇 从 localStorage 读取 token (如果存在)
    token: localStorage.getItem('token') || '',
    userInfo: null,
    permissions: []
  }),
  // ...
})
```

#### 位置 3: 请求拦截器使用 Token

```javascript
// 文件: src/utils/request.js
// 位置: 请求拦截器

service.interceptors.request.use(
  config => {
    const userStore = useUserStore()
    
    // 👇 从 Pinia Store 读取 token
    if (userStore.token) {
      // 👇 自动添加到请求头
      config.headers['Authorization'] = `Bearer ${userStore.token}`
    }
    
    return config
  }
)
```

#### 位置 4: 登出时删除 Token

```javascript
// 文件: src/stores/user.js
// 函数: logout()

async logout() {
  // 1. 清空 Pinia Store
  this.token = ''
  this.userInfo = null
  this.permissions = []
  
  // 2. 删除 localStorage 中的 token
  localStorage.removeItem('token')        // 👈 删除 localStorage
  localStorage.removeItem('userInfo')     // 👈 删除用户信息
  
  // 3. 跳转到登录页
  router.push('/login')
}
```

---

## Token 的读取和使用

### 🔍 如何读取 Token

#### 方式 1: 从 localStorage 读取

```javascript
// 直接读取
const token = localStorage.getItem('token')
console.log('Token:', token)

// 检查是否存在
if (localStorage.getItem('token')) {
  console.log('用户已登录')
} else {
  console.log('用户未登录')
}
```

#### 方式 2: 从 Pinia Store 读取 (推荐)

```javascript
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

// 读取 token
const token = userStore.token
console.log('Token:', token)

// 检查是否登录
if (userStore.isLoggedIn) {
  console.log('用户已登录')
} else {
  console.log('用户未登录')
}
```

#### 方式 3: 在请求拦截器中自动使用

```javascript
// 文件: src/utils/request.js
// 请求拦截器会自动读取 token 并添加到请求头

// 无需手动操作，每个请求都会自动携带 token
const response = await getOrderList()  // ✅ token 自动添加
```

### 📤 Token 的使用场景

| 场景 | 代码位置 | 说明 |
|------|---------|------|
| **请求头** | `src/utils/request.js` | 自动添加到 Authorization |
| **路由守卫** | `src/router/index.js` | 检查登录状态 |
| **页面组件** | 任何组件 | 通过 `useUserStore()` 访问 |
| **登录页面** | `src/views/login/index.vue` | 登录后保存 token |

---

## Token 的生命周期

### 🔄 完整的生命周期

```
1. 初始状态
   ↓
   - localStorage: 无 token (或有过期的 token)
   - Pinia Store: token = '' (空字符串)
   ↓
2. 用户登录
   ↓
   - 调用登录接口
   - 后端返回 token
   - 保存到 localStorage: localStorage.setItem('token', token)
   - 保存到 Pinia Store: this.token = token
   ↓
3. 使用阶段
   ↓
   - Store 中的 token 用于快速访问
   - localStorage 中的 token 用于持久化
   - 请求拦截器自动从 Store 读取并添加到请求头
   ↓
4. 页面刷新
   ↓
   - Store 初始化时从 localStorage 读取: localStorage.getItem('token')
   - Store 状态恢复，token 继续可用
   ↓
5. 用户登出
   ↓
   - 清空 Store: this.token = ''
   - 删除 localStorage: localStorage.removeItem('token')
   - 跳转到登录页
   ↓
6. Token 过期
   ↓
   - 后端返回 401 状态码
   - 响应拦截器自动调用 logout()
   - 清除所有 token，跳转到登录页
```

---

## 代码示例

### 示例 1: 完整的登录流程

```javascript
// 文件: src/views/login/index.vue

<script setup>
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'

const userStore = useUserStore()

const handleLogin = async () => {
  try {
    // 1. 调用登录接口
    const response = await userStore.login({
      username: 'admin',
      password: '123456'
    })
    
    // 2. token 已经在 login() 方法中保存到 localStorage 和 Store
    // 不需要手动操作
    
    // 3. 保存用户信息 (如果需要)
    if (userStore.userInfo) {
      localStorage.setItem('userInfo', JSON.stringify(userStore.userInfo))
    }
    
    ElMessage.success('登录成功')
    router.push('/')
  } catch (error) {
    ElMessage.error('登录失败')
  }
}
</script>
```

### 示例 2: 检查登录状态

```javascript
// 在组件中检查登录状态

<script setup>
import { useUserStore } from '@/stores/user'
import { onMounted } from 'vue'
import router from '@/router'

const userStore = useUserStore()

onMounted(() => {
  // 方式1: 使用 getter
  if (!userStore.isLoggedIn) {
    router.push('/login')
    return
  }
  
  // 方式2: 直接检查 token
  if (!userStore.token) {
    router.push('/login')
    return
  }
  
  // 方式3: 检查 localStorage (不推荐，但可以)
  if (!localStorage.getItem('token')) {
    router.push('/login')
    return
  }
})
</script>
```

### 示例 3: 在路由守卫中使用

```javascript
// 文件: src/router/index.js

import { useUserStore } from '@/stores/user'

router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  
  // 检查 token 是否存在
  if (to.path === '/login') {
    // 如果已登录，跳转到首页
    if (userStore.isLoggedIn) {
      next('/')
    } else {
      next()
    }
  } else {
    // 需要登录的页面
    if (userStore.isLoggedIn) {
      next()
    } else {
      // 没有 token，跳转到登录页
      next('/login')
    }
  }
})
```

### 示例 4: 手动刷新 Token

```javascript
// 如果需要手动刷新 token

const refreshToken = async () => {
  try {
    // 1. 调用刷新 token 接口
    const response = await refreshTokenApi()
    
    // 2. 更新 token
    const newToken = response.data.token
    
    // 3. 更新 localStorage
    localStorage.setItem('token', newToken)
    
    // 4. 更新 Store
    const userStore = useUserStore()
    userStore.token = newToken
    
    return newToken
  } catch (error) {
    // 刷新失败，登出
    const userStore = useUserStore()
    await userStore.logout()
    throw error
  }
}
```

### 示例 5: 获取 Token 值

```javascript
// 在组件中获取 token

<script setup>
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

// 方式1: 从 Store 获取 (推荐)
const token = userStore.token
console.log('Token:', token)

// 方式2: 从 localStorage 获取
const tokenFromStorage = localStorage.getItem('token')
console.log('Token from storage:', tokenFromStorage)

// 方式3: 获取完整的用户信息
console.log('Is logged in:', userStore.isLoggedIn)
console.log('Username:', userStore.username)
console.log('Role:', userStore.role)
</script>
```

---

## 最佳实践

### ✅ 1. 优先使用 Pinia Store

```javascript
// ✅ 推荐: 使用 Store
const userStore = useUserStore()
const token = userStore.token

// ❌ 不推荐: 直接使用 localStorage
const token = localStorage.getItem('token')
```

**原因:**
- Store 是响应式的，数据变化会自动更新视图
- Store 提供了统一的状态管理
- Store 提供了便捷的 getters (如 `isLoggedIn`)

### ✅ 2. localStorage 用于持久化

```javascript
// ✅ 正确: 在登录时同时保存到 localStorage 和 Store
async login(loginForm) {
  const token = 'xxx'
  this.token = token                    // 保存到 Store
  localStorage.setItem('token', token)  // 保存到 localStorage
}

// ✅ 正确: Store 初始化时从 localStorage 读取
state: () => ({
  token: localStorage.getItem('token') || ''
})
```

### ✅ 3. 登出时清除所有数据

```javascript
// ✅ 完整清除
async logout() {
  // 1. 清空 Store
  this.token = ''
  this.userInfo = null
  this.permissions = []
  
  // 2. 清除 localStorage
  localStorage.removeItem('token')
  localStorage.removeItem('userInfo')
  
  // 3. 跳转登录页
  router.push('/login')
}
```

### ✅ 4. 自动处理 Token 过期

```javascript
// ✅ 在响应拦截器中处理 401
service.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      // Token 过期，自动登出
      const userStore = useUserStore()
      userStore.logout()
    }
    return Promise.reject(error)
  }
)
```

### ✅ 5. 检查 Token 是否有效

```javascript
// ✅ 检查 token 是否存在且有效
const userStore = useUserStore()

if (userStore.isLoggedIn && userStore.token) {
  // Token 存在，可以继续操作
} else {
  // Token 不存在，跳转登录页
  router.push('/login')
}
```

---

## 项目中的实际代码

### 📁 相关文件位置

| 文件 | 作用 | 关键代码 |
|------|------|---------|
| **`src/stores/user.js`** | Token 存储和管理的核心 | `localStorage.setItem('token')`<br>`state.token = localStorage.getItem('token')` |
| **`src/utils/request.js`** | 请求拦截器，自动添加 token | `config.headers['Authorization'] = \`Bearer ${token}\`` |
| **`src/views/login/index.vue`** | 登录页面，调用登录方法 | `await userStore.login(loginForm)` |
| **`src/router/index.js`** | 路由守卫，检查 token | `if (!userStore.isLoggedIn)` |

### 🔍 关键代码片段

#### 1. Store 中保存 Token

```7:27:src/stores/user.js
  state: () => ({
    token: localStorage.getItem('token') || '',  // 👈 从 localStorage 读取
    userInfo: null,
    permissions: []
  }),
  // ...
  actions: {
    async login(loginForm) {
      const mockToken = 'mock-token-' + Date.now()
      this.token = mockToken                      // 👈 保存到 Store
      localStorage.setItem('token', mockToken)    // 👈 保存到 localStorage
      // ...
    }
  }
```

#### 2. 请求拦截器使用 Token

```14:20:src/utils/request.js
service.interceptors.request.use(
  config => {
    const userStore = useUserStore()
    if (userStore.token) {
      config.headers['Authorization'] = `Bearer ${userStore.token}`  // 👈 自动添加 token
    }
    return config
  }
)
```

#### 3. 登出时清除 Token

```74:82:src/stores/user.js
async logout() {
  this.token = ''
  this.userInfo = null
  this.permissions = []
  localStorage.removeItem('token')      // 👈 删除 localStorage 中的 token
  localStorage.removeItem('userInfo')
  router.push('/login')
}
```

---

## 常见问题

### ❓ Q1: Token 保存在 localStorage 安全吗?

**答案:**
- ⚠️ **不是最安全的**，但通常可以接受
- ✅ **优点**: 持久化、使用简单
- ❌ **缺点**: 容易受到 XSS 攻击
- 🔒 **更安全的方式**: 使用 httpOnly Cookie (需要后端配合)

### ❓ Q2: 为什么要在两个地方保存?

**答案:**
- **localStorage**: 持久化存储，页面刷新后仍然存在
- **Pinia Store**: 运行时状态，响应式、快速访问
- **配合使用**: Store 初始化时从 localStorage 读取，运行时使用 Store

### ❓ Q3: Token 过期后怎么处理?

**答案:**
在响应拦截器中处理:

```javascript
if (res.code === 401) {
  const userStore = useUserStore()
  userStore.logout()  // 自动清除 token，跳转登录页
}
```

### ❓ Q4: 如何查看 localStorage 中的 Token?

**答案:**
1. 打开浏览器开发者工具 (F12)
2. 切换到 **Application** (Chrome) 或 **存储** (Firefox)
3. 左侧菜单找到 **Local Storage**
4. 选择你的域名
5. 找到 `token` 键，查看值

### ❓ Q5: 如何在代码中调试 Token?

**答案:**
```javascript
// 在浏览器控制台或代码中
console.log('Token from Store:', useUserStore().token)
console.log('Token from localStorage:', localStorage.getItem('token'))
console.log('Is logged in:', useUserStore().isLoggedIn)
```

---

## 总结

### 📌 关键要点

1. ✅ **Token 保存在两个地方**:
   - `localStorage` - 持久化存储 (浏览器本地)
   - `Pinia Store` - 运行时状态 (内存)

2. ✅ **存储流程**:
   - 登录时保存到 localStorage 和 Store
   - Store 初始化时从 localStorage 读取
   - 请求拦截器从 Store 读取并添加到请求头

3. ✅ **使用方式**:
   - 优先使用 `userStore.token` 或 `userStore.isLoggedIn`
   - 请求时自动添加，无需手动操作

4. ✅ **清除方式**:
   - 登出时清除 localStorage 和 Store
   - Token 过期时自动清除

### 📂 相关文件

- `src/stores/user.js` - Token 存储和管理的核心
- `src/utils/request.js` - 请求拦截器，自动添加 token
- `src/views/login/index.vue` - 登录页面
- `src/router/index.js` - 路由守卫，检查 token

---

现在你知道 Token 保存在哪里了吗? 😊

**答案: Token 保存在 `localStorage` 和 `Pinia Store` 中!** ✨

