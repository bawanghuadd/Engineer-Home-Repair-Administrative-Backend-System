# 前端 API 传参完整指南

## 📋 目录
- [参数传递方式](#参数传递方式)
- [订单相关接口](#订单相关接口)
- [工程师相关接口](#工程师相关接口)
- [客户相关接口](#客户相关接口)
- [认证相关接口](#认证相关接口)
- [统计相关接口](#统计相关接口)
- [通用规则](#通用规则)

---

## 参数传递方式

### 1. GET 请求 - 使用 `params` (查询字符串)
```javascript
// 参数会拼接到 URL 后面，如: /api/orders?page=1&size=10
request({
  url: '/orders',
  method: 'get',
  params: { page: 1, size: 10 }  // ✅ 使用 params
})
```

### 2. POST/PUT 请求 - 使用 `data` (请求体)
```javascript
// 参数会放在请求体中以 JSON 格式发送
request({
  url: '/orders',
  method: 'post',
  data: { orderNo: 'xxx', status: 1 }  // ✅ 使用 data
})
```

### 3. DELETE 请求 - 通常不需要参数
```javascript
request({
  url: `/orders/${id}`,
  method: 'delete'
})
```

---

## 订单相关接口

### 1. 获取订单列表
```javascript
// API: GET /orders
// 前端调用
getOrderList({
  page: 1,           // 页码
  size: 10,          // 每页数量
  status: 'pending', // 订单状态(可选)
  keyword: '关键词'   // 搜索关键词(可选)
})
```

### 2. 获取订单详情
```javascript
// API: GET /orders/{id}
// 前端调用
getOrderDetail(orderId)  // 只需传订单ID
```

### 3. 创建订单
```javascript
// API: POST /orders
// 前端调用
createOrder({
  customerId: 100,              // 客户ID (必填)
  orderType: 1,                 // 订单类型: 1-项目型 2-服务型 (必填)
  serviceType: 1,               // 服务类型: 1-集成服务 2-售后问题 3-售后工程 4-团队 (必填)
  serviceMode: 2,               // 服务方式: 1-线上 2-线下 (必填)
  serviceTime: '2023-11-25 14:00:00',  // 期望服务时间
  serviceAddress: '北京市朝阳区xxx',    // 服务地址
  serviceProvince: '北京市',     // 服务省份
  serviceCity: '北京市',         // 服务城市
  serviceDistrict: '朝阳区',     // 服务区县
  budgetAmount: '500.00',       // 预算金额
  requirement: '需求描述',       // 需求说明
  publishMode: 1,               // 发布模式: 1-公开 2-指定
  initiatorType: 1,             // 发起方类型: 1-客户发起 2-平台发起
  isDraft: 0                    // 是否草稿: 0-否 1-是
})
```

### 4. 更新订单
```javascript
// API: PUT /orders/{id}
// 前端调用
updateOrder(orderId, {
  serviceTime: '2023-11-26 14:00:00',  // 更新服务时间
  actualAmount: '480.00',              // 实际金额
  status: 3                            // 更新状态
})
```

### 5. 更新订单状态
```javascript
// API: PUT /orders/{id}/status
// 前端调用
updateOrderStatus(orderId, status)  // status 为数字 1-10
```

### 6. 分配工程师
```javascript
// API: POST /orders/{id}/assign
// 前端调用
assignEngineer(orderId, engineerId)
```

### 7. 订单列表(平台管理员) ⭐ 重点
```javascript
// API: POST /engineer/order/orders/list
// 前端调用
getOrdersListByAdmin({
  // === 基础查询 ===
  page: 1,                      // 页码 (非必填，但建议传)
  size: 10,                     // 每页数量 (非必填，但建议传)
  
  // === 订单基本信息 ===
  id: 1,                        // 订单ID
  orderNo: 'WX202311210001',    // 订单号
  orderType: 1,                 // 订单类型: 1-项目型 2-服务型
  serviceType: 1,               // 服务类型: 1-集成服务 2-售后问题 3-售后工程 4-团队
  
  // === 关联实体 ===
  customerId: 100,              // 客户ID
  engineerId: 200,              // 工程师ID
  providerId: 300,              // 服务商ID
  
  // === 服务信息 ===
  serviceMode: 2,               // 服务方式: 1-线上 2-线下
  serviceProvince: '北京市',     // 服务省份
  serviceCity: '北京市',         // 服务城市
  serviceDistrict: '朝阳区',     // 服务区县
  
  // === 订单状态 ===
  status: 2,                    // 订单状态: 1-待付款 2-待接单 3-已接单 4-已签约 5-服务中 6-待验收 7-待验收 8-已完成 9-售后中 10-已取消
  isDraft: 0,                   // 是否草稿: 0-否 1-是
  
  // === 审核相关 ===
  auditType: 2,                 // 审核类型: 1-服务商审核 2-平台审核
  auditResult: 1,               // 审核结果: 1-通过 2-拒绝
  
  // === 时间相关 (所有时间字段都可用于筛选) ===
  createdAt: '2023-11-01',      // 创建时间
  signedAt: '2023-11-21',       // 签约时间
  startedAt: '2023-11-21',      // 开始服务时间
  completedAt: '2023-11-21',    // 完成时间
  
  // === 金额相关 ===
  budgetAmount: '500.00',       // 预算金额
  totalAmount: '500.00',        // 订单总金额
  
  // === 其他 ===
  publishMode: 1,               // 发布模式: 1-公开 2-指定
  initiatorType: 1              // 发起方类型: 1-客户发起 2-平台发起
})
```

**订单状态枚举值:**
| 数值 | 状态说明 | 前端显示样式 |
|------|---------|-------------|
| 1 | 待付款 | warning |
| 2 | 待接单 | info |
| 3 | 已接单 | primary |
| 4 | 已签约 | primary |
| 5 | 服务中 | warning |
| 6 | 待验收 | warning |
| 7 | 待验收 | warning |
| 8 | 已完成 | success |
| 9 | 售后中 | warning |
| 10 | 已取消 | danger |

### 8. 审核订单
```javascript
// API: POST /engineer/order/audit
// 前端调用
auditOrder(orderId, {
  auditResult: 1,        // 审核结果: 1-通过 2-驳回 (必填)
  auditRemark: '审核通过' // 审核备注 (必填)
})
```

### 9. 导出订单
```javascript
// API: GET /orders/export
// 前端调用
exportOrders({
  status: 'completed',
  startDate: '2023-11-01',
  endDate: '2023-11-30'
})
```

---

## 工程师相关接口

### 1. 获取工程师列表
```javascript
// API: GET /engineers
// 前端调用
getEngineerList({
  page: 1,
  size: 10,
  keyword: '关键词',    // 搜索关键词
  status: 'active'     // 工程师状态
})
```

### 2. 获取工程师详情
```javascript
// API: GET /engineers/{id}
// 前端调用
getEngineerDetail(engineerId)
```

### 3. 创建工程师
```javascript
// API: POST /engineers
// 前端调用
createEngineer({
  name: '张工',              // 姓名 (必填)
  phone: '13800138000',     // 手机号 (必填)
  idCard: '110101199001011234',  // 身份证号 (必填)
  email: 'zhang@example.com',    // 邮箱 (可选)
  serviceAreas: ['北京', '上海'], // 服务区域 (必填)
  skills: ['空调维修', '冰箱维修'], // 技能列表 (必填)
  certifications: ['制冷证'],     // 证书列表 (可选)
  avatar: 'http://...',          // 头像URL (可选)
  address: '北京市朝阳区xxx'       // 地址 (可选)
})
```

### 4. 更新工程师
```javascript
// API: PUT /engineers/{id}
// 前端调用
updateEngineer(engineerId, {
  name: '张工',
  phone: '13800138000',
  serviceAreas: ['北京', '上海', '深圳']
})
```

### 5. 审核工程师资质
```javascript
// API: POST /engineers/{id}/review
// 前端调用
reviewEngineer(engineerId, 'approved', '资质审核通过')
// 参数: (工程师ID, 状态, 原因)
// 状态: 'approved' | 'rejected'
```

### 6. 设置服务区域
```javascript
// API: PUT /engineers/{id}/areas
// 前端调用
setServiceAreas(engineerId, ['北京', '上海', '广州'])
```

### 7. 设置接单权限
```javascript
// API: PUT /engineers/{id}/permission
// 前端调用
setAcceptPermission(engineerId, true)  // true-可接单 false-不可接单
```

### 8. 获取工程师绩效
```javascript
// API: GET /engineers/{id}/performance
// 前端调用
getEngineerPerformance(engineerId, {
  startDate: '2023-11-01',
  endDate: '2023-11-30'
})
```

---

## 客户相关接口

### 1. 获取客户列表
```javascript
// API: GET /customers
// 前端调用
getCustomerList({
  page: 1,
  size: 10,
  keyword: '关键词',    // 搜索姓名/手机号
  level: 'vip',        // 客户等级
  status: 'active'     // 客户状态
})
```

### 2. 获取客户详情
```javascript
// API: GET /customers/{id}
// 前端调用
getCustomerDetail(customerId)
```

### 3. 创建客户
```javascript
// API: POST /customers
// 前端调用
createCustomer({
  name: '张三',              // 姓名 (必填)
  phone: '13800138000',     // 手机号 (必填)
  email: 'zhangsan@example.com',  // 邮箱 (可选)
  company: 'XX公司',         // 公司名称 (可选)
  address: '北京市朝阳区xxx', // 地址 (可选)
  level: 'normal',          // 客户等级: normal|vip|svip (可选)
  tags: ['优质客户'],        // 标签 (可选)
  remark: '备注信息'         // 备注 (可选)
})
```

### 4. 更新客户
```javascript
// API: PUT /customers/{id}
// 前端调用
updateCustomer(customerId, {
  name: '张三',
  level: 'vip',
  tags: ['优质客户', 'VIP']
})
```

### 5. 设置客户标签
```javascript
// API: PUT /customers/{id}/tags
// 前端调用
setCustomerTags(customerId, ['优质客户', 'VIP', '长期合作'])
```

### 6. 获取投诉列表
```javascript
// API: GET /complaints
// 前端调用
getComplaintList({
  page: 1,
  size: 10,
  status: 'pending',    // 投诉状态
  customerId: 100,      // 客户ID
  engineerId: 200       // 工程师ID
})
```

### 7. 处理投诉
```javascript
// API: POST /complaints/{id}/handle
// 前端调用
handleComplaint(complaintId, {
  result: '处理结果',      // 处理结果 (必填)
  solution: '解决方案',    // 解决方案 (必填)
  compensation: '100',    // 补偿金额 (可选)
  remark: '备注信息'       // 备注 (可选)
})
```

---

## 认证相关接口

### 1. 用户登录
```javascript
// API: POST /auth/login
// 前端调用
login({
  username: 'admin',     // 用户名 (必填)
  password: '123456',    // 密码 (必填)
  captcha: '1234',       // 验证码 (如果需要)
  remember: true         // 记住我 (可选)
})
```

### 2. 用户登出
```javascript
// API: POST /auth/logout
// 前端调用
logout()  // 无需参数
```

### 3. 获取用户信息
```javascript
// API: GET /auth/user-info
// 前端调用
getUserInfo()  // 无需参数
```

### 4. 修改密码
```javascript
// API: POST /auth/change-password
// 前端调用
changePassword({
  oldPassword: '123456',     // 旧密码 (必填)
  newPassword: 'newpass123', // 新密码 (必填)
  confirmPassword: 'newpass123'  // 确认密码 (必填)
})
```

---

## 统计相关接口

### 1. 订单统计
```javascript
// API: GET /orders/stats
// 前端调用
getOrderStats({
  startDate: '2023-11-01',
  endDate: '2023-11-30',
  groupBy: 'status'  // 按状态分组
})
```

### 2. 工程师统计
```javascript
// API: GET /engineers/stats
// 前端调用
getEngineerStats({
  startDate: '2023-11-01',
  endDate: '2023-11-30',
  region: '北京'  // 按地区筛选
})
```

### 3. 客户统计
```javascript
// API: GET /customers/stats
// 前端调用
getCustomerStats({
  startDate: '2023-11-01',
  endDate: '2023-11-30',
  type: 'source'  // 统计类型: source-来源 level-等级
})
```

---

## 通用规则

### 1. 分页参数 (适用于所有列表接口)
```javascript
{
  page: 1,           // 页码，从 1 开始
  size: 10,          // 每页数量，通常 10/20/50
  sortField: 'createTime',  // 排序字段 (可选)
  sortOrder: 'desc'  // 排序方式: asc | desc (可选)
}
```

### 2. 时间范围参数
```javascript
{
  startDate: '2023-11-01',      // 开始日期 (格式: YYYY-MM-DD)
  endDate: '2023-11-30',        // 结束日期 (格式: YYYY-MM-DD)
  // 或者
  startTime: '2023-11-01 00:00:00',  // 开始时间 (格式: YYYY-MM-DD HH:mm:ss)
  endTime: '2023-11-30 23:59:59'     // 结束时间 (格式: YYYY-MM-DD HH:mm:ss)
}
```

### 3. 搜索参数
```javascript
{
  keyword: '关键词',    // 通用搜索关键词
  // 或者具体字段
  name: '张三',         // 按姓名搜索
  phone: '138',         // 按手机号搜索
  orderNo: 'WX2023'     // 按订单号搜索
}
```

### 4. 状态筛选
```javascript
{
  status: 'active',     // 使用字符串
  // 或者
  status: 1            // 使用数字 (具体看后端定义)
}
```

### 5. 空值处理原则
```javascript
// ✅ 推荐：只传有值的参数
const params = { page: 1, size: 10 }
if (keyword) params.keyword = keyword
if (status) params.status = status

// ❌ 不推荐：传空值
const params = {
  page: 1,
  size: 10,
  keyword: '',    // 空字符串可能导致问题
  status: null    // null 可能导致问题
}
```

### 6. 日期格式规范
```javascript
// Element Plus DatePicker 配置
<el-date-picker
  v-model="dateRange"
  type="daterange"
  value-format="YYYY-MM-DD"  // ✅ 设置输出格式
/>

// 时间选择器配置
<el-date-picker
  v-model="datetime"
  type="datetime"
  value-format="YYYY-MM-DD HH:mm:ss"  // ✅ 带时分秒
/>
```

### 7. 数组参数传递
```javascript
{
  ids: [1, 2, 3],                    // 数组直接传递
  tags: ['标签1', '标签2'],           // 字符串数组
  areas: ['北京', '上海']             // 地区数组
}
```

### 8. 文件上传参数
```javascript
const formData = new FormData()
formData.append('file', file)          // 文件对象
formData.append('type', 'avatar')      // 附加参数
formData.append('category', 'image')   // 分类

// 请求配置
{
  headers: {
    'Content-Type': 'multipart/form-data'
  }
}
```

---

## 调试技巧

### 1. 控制台打印参数
```javascript
console.log('📤 请求参数:', params)
const response = await apiFunction(params)
console.log('📥 响应数据:', response)
```

### 2. 使用浏览器 DevTools
1. 按 `F12` 打开开发者工具
2. 切换到 `Network` 标签
3. 筛选 `XHR` 或 `Fetch` 请求
4. 找到对应的接口请求
5. 查看 `Headers` → `Request Payload` (请求参数)
6. 查看 `Response` (响应数据)

### 3. 使用请求拦截器打印
```javascript
// 在 src/utils/request.js 中添加
request.interceptors.request.use(config => {
  console.log('📤 API请求:', {
    url: config.url,
    method: config.method,
    params: config.params,
    data: config.data
  })
  return config
})

request.interceptors.response.use(response => {
  console.log('📥 API响应:', {
    url: response.config.url,
    data: response.data
  })
  return response
})
```

### 4. 使用 API 测试工具
- **Postman**: 独立应用，功能强大
- **Apifox**: 国产工具，支持中文
- **Thunder Client**: VS Code 插件
- **REST Client**: VS Code 插件

---

## 常见错误处理

### 1. 参数位置错误
```javascript
// ❌ 错误：GET 请求使用 data
request({
  url: '/orders',
  method: 'get',
  data: { page: 1 }  // 错误！
})

// ✅ 正确：GET 请求使用 params
request({
  url: '/orders',
  method: 'get',
  params: { page: 1 }  // 正确！
})
```

### 2. 参数类型错误
```javascript
// ❌ 错误：数字字段传字符串
{
  status: '1',          // 错误！应该是数字
  customerId: '100'     // 错误！应该是数字
}

// ✅ 正确：使用正确的类型
{
  status: 1,           // 正确！
  customerId: 100      // 正确！
}
```

### 3. 日期格式错误
```javascript
// ❌ 错误的日期格式
{
  startDate: '2023/11/01',      // 错误！
  endDate: '11-30-2023'         // 错误！
}

// ✅ 正确的日期格式
{
  startDate: '2023-11-01',      // 正确！
  endDate: '2023-11-30'         // 正确！
}
```

### 4. 缺少必填参数
```javascript
// ❌ 错误：缺少必填参数
createOrder({
  // customerId 是必填的，但没有传
  serviceType: 1
})

// ✅ 正确：包含所有必填参数
createOrder({
  customerId: 100,        // ✅ 必填
  orderType: 1,           // ✅ 必填
  serviceType: 1,         // ✅ 必填
  serviceMode: 2          // ✅ 必填
})
```

---

## 实际应用示例

### 示例 1: 订单列表页面完整示例
```vue
<template>
  <div>
    <!-- 搜索表单 -->
    <el-form :inline="true">
      <el-form-item label="订单号">
        <el-input v-model="searchForm.orderNo" placeholder="请输入订单号" />
      </el-form-item>
      <el-form-item label="订单状态">
        <el-select v-model="searchForm.status" placeholder="请选择状态">
          <el-option label="待接单" :value="2" />
          <el-option label="已接单" :value="3" />
          <el-option label="服务中" :value="5" />
          <el-option label="已完成" :value="8" />
        </el-select>
      </el-form-item>
      <el-form-item label="日期范围">
        <el-date-picker
          v-model="searchForm.dateRange"
          type="daterange"
          value-format="YYYY-MM-DD"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="handleSearch">搜索</el-button>
        <el-button @click="handleReset">重置</el-button>
      </el-form-item>
    </el-form>

    <!-- 表格 -->
    <el-table :data="tableData" v-loading="loading">
      <el-table-column prop="orderNo" label="订单号" />
      <el-table-column prop="customerName" label="客户" />
      <el-table-column prop="status" label="状态">
        <template #default="{ row }">
          <el-tag :type="getStatusType(row.status)">
            {{ getStatusText(row.status) }}
          </el-tag>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <el-pagination
      v-model:current-page="pagination.page"
      v-model:page-size="pagination.size"
      :total="pagination.total"
      @current-change="handlePageChange"
      @size-change="handleSizeChange"
    />
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { getOrdersListByAdmin } from '@/api/order'
import { ElMessage } from 'element-plus'

// 搜索表单
const searchForm = reactive({
  orderNo: '',
  status: null,
  dateRange: []
})

// 分页
const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

// 表格数据
const tableData = ref([])
const loading = ref(false)

// 获取订单列表
const fetchOrderList = async () => {
  loading.value = true
  try {
    // 构建请求参数
    const params = {
      page: pagination.page,
      size: pagination.size
    }
    
    // 添加搜索条件（只添加有值的参数）
    if (searchForm.orderNo) {
      params.orderNo = searchForm.orderNo
    }
    if (searchForm.status !== null) {
      params.status = searchForm.status
    }
    if (searchForm.dateRange?.length === 2) {
      params.startDate = searchForm.dateRange[0]
      params.endDate = searchForm.dateRange[1]
    }
    
    console.log('📤 请求参数:', params)
    
    // 调用接口
    const response = await getOrdersListByAdmin(params)
    
    console.log('📥 响应数据:', response)
    
    // 处理响应数据
    if (response.code === 200) {
      tableData.value = response.data.list || response.data.records || []
      pagination.total = response.data.total || 0
    }
  } catch (error) {
    console.error('获取订单列表失败:', error)
    ElMessage.error('获取订单列表失败')
  } finally {
    loading.value = false
  }
}

// 搜索
const handleSearch = () => {
  pagination.page = 1  // 重置到第一页
  fetchOrderList()
}

// 重置
const handleReset = () => {
  searchForm.orderNo = ''
  searchForm.status = null
  searchForm.dateRange = []
  pagination.page = 1
  fetchOrderList()
}

// 页码变化
const handlePageChange = (page) => {
  pagination.page = page
  fetchOrderList()
}

// 每页数量变化
const handleSizeChange = (size) => {
  pagination.size = size
  pagination.page = 1
  fetchOrderList()
}

// 获取状态文本
const getStatusText = (status) => {
  const map = {
    1: '待付款', 2: '待接单', 3: '已接单', 4: '已签约',
    5: '服务中', 6: '待验收', 7: '待验收', 8: '已完成',
    9: '售后中', 10: '已取消'
  }
  return map[status] || '未知'
}

// 获取状态类型
const getStatusType = (status) => {
  const map = {
    1: 'warning', 2: 'info', 3: 'primary', 4: 'primary',
    5: 'warning', 6: 'warning', 7: 'warning', 8: 'success',
    9: 'warning', 10: 'danger'
  }
  return map[status] || 'info'
}

// 初始化
onMounted(() => {
  fetchOrderList()
})
</script>
```

### 示例 2: 创建订单表单
```vue
<template>
  <el-dialog v-model="visible" title="创建订单" width="800px">
    <el-form :model="form" :rules="rules" ref="formRef" label-width="120px">
      <el-form-item label="客户" prop="customerId">
        <el-select v-model="form.customerId" placeholder="请选择客户">
          <el-option
            v-for="item in customerList"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      
      <el-form-item label="订单类型" prop="orderType">
        <el-radio-group v-model="form.orderType">
          <el-radio :label="1">项目型</el-radio>
          <el-radio :label="2">服务型</el-radio>
        </el-radio-group>
      </el-form-item>
      
      <el-form-item label="服务类型" prop="serviceType">
        <el-select v-model="form.serviceType" placeholder="请选择服务类型">
          <el-option label="集成服务" :value="1" />
          <el-option label="售后问题" :value="2" />
          <el-option label="售后工程" :value="3" />
          <el-option label="团队" :value="4" />
        </el-select>
      </el-form-item>
      
      <el-form-item label="服务方式" prop="serviceMode">
        <el-radio-group v-model="form.serviceMode">
          <el-radio :label="1">线上</el-radio>
          <el-radio :label="2">线下</el-radio>
        </el-radio-group>
      </el-form-item>
      
      <el-form-item label="服务时间" prop="serviceTime">
        <el-date-picker
          v-model="form.serviceTime"
          type="datetime"
          value-format="YYYY-MM-DD HH:mm:ss"
          placeholder="选择服务时间"
        />
      </el-form-item>
      
      <el-form-item label="服务地址" prop="serviceAddress" v-if="form.serviceMode === 2">
        <el-input v-model="form.serviceAddress" placeholder="请输入服务地址" />
      </el-form-item>
      
      <el-form-item label="预算金额" prop="budgetAmount">
        <el-input v-model="form.budgetAmount" placeholder="请输入预算金额">
          <template #append>元</template>
        </el-input>
      </el-form-item>
      
      <el-form-item label="需求说明" prop="requirement">
        <el-input
          v-model="form.requirement"
          type="textarea"
          :rows="4"
          placeholder="请输入需求说明"
        />
      </el-form-item>
      
      <el-form-item label="发布模式" prop="publishMode">
        <el-radio-group v-model="form.publishMode">
          <el-radio :label="1">公开</el-radio>
          <el-radio :label="2">指定工程师</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    
    <template #footer>
      <el-button @click="visible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit" :loading="submitting">
        创建订单
      </el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { createOrder } from '@/api/order'
import { ElMessage } from 'element-plus'

const visible = ref(false)
const formRef = ref()
const submitting = ref(false)

// 表单数据
const form = reactive({
  customerId: null,
  orderType: 1,
  serviceType: null,
  serviceMode: 2,
  serviceTime: '',
  serviceAddress: '',
  budgetAmount: '',
  requirement: '',
  publishMode: 1,
  initiatorType: 2,  // 2-平台发起
  isDraft: 0         // 0-非草稿
})

// 验证规则
const rules = {
  customerId: [
    { required: true, message: '请选择客户', trigger: 'change' }
  ],
  orderType: [
    { required: true, message: '请选择订单类型', trigger: 'change' }
  ],
  serviceType: [
    { required: true, message: '请选择服务类型', trigger: 'change' }
  ],
  serviceMode: [
    { required: true, message: '请选择服务方式', trigger: 'change' }
  ],
  budgetAmount: [
    { required: true, message: '请输入预算金额', trigger: 'blur' }
  ]
}

// 提交表单
const handleSubmit = async () => {
  try {
    // 验证表单
    await formRef.value.validate()
    
    submitting.value = true
    
    // 构建提交数据（只提交有值的字段）
    const submitData = {
      customerId: form.customerId,
      orderType: form.orderType,
      serviceType: form.serviceType,
      serviceMode: form.serviceMode,
      budgetAmount: form.budgetAmount,
      publishMode: form.publishMode,
      initiatorType: form.initiatorType,
      isDraft: form.isDraft
    }
    
    // 添加可选字段
    if (form.serviceTime) submitData.serviceTime = form.serviceTime
    if (form.serviceAddress) submitData.serviceAddress = form.serviceAddress
    if (form.requirement) submitData.requirement = form.requirement
    
    console.log('📤 提交数据:', submitData)
    
    // 调用接口
    const response = await createOrder(submitData)
    
    if (response.code === 200) {
      ElMessage.success('创建订单成功')
      visible.value = false
      // 触发刷新列表事件
      emit('success')
    }
  } catch (error) {
    console.error('创建订单失败:', error)
    if (error !== false) {  // 表单验证失败会返回 false
      ElMessage.error('创建订单失败')
    }
  } finally {
    submitting.value = false
  }
}
</script>
```

---

## 相关文件索引

- **API 定义文件**:
  - `src/api/order.js` - 订单相关接口
  - `src/api/engineer.js` - 工程师相关接口
  - `src/api/customer.js` - 客户相关接口
  - `src/api/auth.js` - 认证相关接口
  - `src/api/statistics.js` - 统计相关接口

- **工具文件**:
  - `src/utils/request.js` - 请求封装
  - `src/utils/index.js` - 工具函数
  - `src/config/index.js` - 配置文件

- **文档文件**:
  - `API_PARAMS_GUIDE.md` - 订单接口详细文档
  - `BACKEND_API_PARAMS.md` - 后端参数对照表
  - `QUICK_API_REFERENCE.md` - API 快速参考

---

## 总结

### ✅ 关键要点

1. **GET 请求使用 `params`，POST/PUT 请求使用 `data`**
2. **只传递有值的参数，避免空字符串或 null**
3. **注意参数类型：数字就用数字，字符串就用字符串**
4. **日期格式统一使用 `YYYY-MM-DD` 或 `YYYY-MM-DD HH:mm:ss`**
5. **必填参数一定要传，可选参数按需传递**
6. **善用浏览器 DevTools 的 Network 面板调试**
7. **接口调用前后打印日志，方便排查问题**

### 🎯 最佳实践

1. 封装通用的请求处理逻辑
2. 统一的错误处理机制
3. 合理使用请求拦截器和响应拦截器
4. 参数验证和类型转换
5. 合理的加载状态管理
6. 友好的错误提示

希望这份指南能帮助你更好地理解和使用后端 API 接口！🎉

