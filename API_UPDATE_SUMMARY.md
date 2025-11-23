# API 参数传递更新总结

## 更新时间
2023-11-21

## 更新目的
根据后端接口 `POST /engineer/order/orders/list` 的要求,规范前端参数传递方式,确保参数正确发送到后端。

## 后端接口信息

- **接口地址**: `/engineer/order/orders/list`
- **请求方法**: POST
- **参数位置**: Request Body (JSON)
- **参数数量**: 52 个(包含所有可选参数)

## 已完成的更新

### 1. API 函数定义 (`src/api/order.js`)

✅ 更新了 `getOrdersListByAdmin` 函数的文档注释,详细说明了所有支持的参数:

- `page` (必填): 页码
- `size` (必填): 每页数量
- `orderNo` (可选): 订单编号
- `customerName` (可选): 客户姓名
- `customerPhone` (可选): 客户电话
- `engineerId` (可选): 工程师ID
- `engineerName` (可选): 工程师姓名
- `status` (可选): 订单状态
- `serviceType` (可选): 服务类型
- `startDate` (可选): 开始日期
- `endDate` (可选): 结束日期
- `sortField` (可选): 排序字段
- `sortOrder` (可选): 排序方式

### 2. 订单状态管理页面 (`src/views/orders/status.vue`)

✅ 更新了 `fetchOrderList` 函数:
- 添加了调试日志输出
- 保持参数按需传递(只传递有值的字段)
- 正确处理日期范围参数

### 3. 订单列表页面 (`src/views/orders/list.vue`)

✅ 从模拟数据切换到真实 API 调用:
- 导入了 `getOrdersListByAdmin` 函数
- 更新了 `fetchOrderList` 函数实现
- 添加了调试日志输出
- 实现了与 status.vue 一致的参数处理逻辑

### 4. 文档创建

✅ 创建了 `API_PARAMS_GUIDE.md`:
- 详细的接口说明
- 参数列表和说明
- 请求示例
- 响应数据格式
- 调试建议
- 常见问题解答

## 参数传递方式

### ✅ 正确的实现方式

```javascript
// 1. 构建基础参数
const requestData = {
  page: pagination.page,
  size: pagination.size
}

// 2. 按需添加筛选条件
if (searchForm.orderNo) {
  requestData.orderNo = searchForm.orderNo
}
if (searchForm.customerName) {
  requestData.customerName = searchForm.customerName
}
if (searchForm.status) {
  requestData.status = searchForm.status
}

// 3. 处理日期范围
if (searchForm.dateRange && searchForm.dateRange.length === 2) {
  requestData.startDate = searchForm.dateRange[0]
  requestData.endDate = searchForm.dateRange[1]
}

// 4. 调用 API
const response = await getOrdersListByAdmin(requestData)
```

### 为什么这样做?

1. **按需传递**: 只传递有值的字段,避免空值干扰后端查询
2. **类型安全**: 确保参数类型正确
3. **可扩展**: 需要新参数时,直接添加即可
4. **可调试**: 添加了 console.log 便于调试

## 调试说明

### 查看请求参数
```javascript
console.log('请求参数:', requestData)
```

### 查看响应数据
```javascript
console.log('响应数据:', response)
```

### 使用浏览器开发者工具
1. 打开 Chrome DevTools
2. 切换到 Network 标签
3. 筛选 Fetch/XHR
4. 找到 `/engineer/order/orders/list` 请求
5. 查看 **Payload** (请求参数)
6. 查看 **Response** (响应数据)

## 其他需要更新的页面

以下页面目前仍在使用模拟数据,后续可以考虑更新:

- [ ] `src/views/orders/complaints.vue` - 订单投诉
- [ ] `src/views/customers/orders.vue` - 客户订单
- [ ] `src/views/customers/list.vue` - 客户列表
- [ ] `src/views/engineers/list.vue` - 工程师列表
- [ ] `src/views/suppliers/list.vue` - 供应商列表

## 参数验证

### 必填参数验证
```javascript
if (!requestData.page || !requestData.size) {
  ElMessage.warning('分页参数不能为空')
  return
}
```

### 日期格式验证
```javascript
// Element Plus DatePicker 自动处理格式
<el-date-picker
  v-model="searchForm.dateRange"
  type="daterange"
  value-format="YYYY-MM-DD"  // 确保输出正确格式
/>
```

## 错误处理

### API 错误处理
```javascript
try {
  const response = await getOrdersListByAdmin(requestData)
  if (response.code === 200 && response.data) {
    // 处理成功响应
  }
} catch (error) {
  console.error('获取订单列表失败:', error)
  ElMessage.error('获取订单列表失败')
}
```

### 响应拦截器处理
在 `src/utils/request.js` 中已配置:
- 自动处理 401 未授权(跳转登录)
- 自动显示错误消息
- 统一错误处理

## 后端接口参数说明(52个参数)

后端显示 52 个参数可能是因为:

1. **对象字段展开**: 后端框架(如 Spring Boot)将请求对象的所有字段都计入参数数量
2. **包含所有可选字段**: 即使前端不传,后端也定义了这些字段
3. **嵌套对象**: 如果有嵌套对象,所有子字段也会被计算

### 实际使用建议
- **必传参数**: `page`, `size`
- **常用筛选**: `orderNo`, `customerName`, `status`, `startDate`, `endDate`
- **其他参数**: 根据具体业务需求按需添加

## 测试建议

### 1. 基础分页测试
```javascript
await getOrdersListByAdmin({ page: 1, size: 10 })
```

### 2. 带筛选条件测试
```javascript
await getOrdersListByAdmin({
  page: 1,
  size: 10,
  status: 'pending',
  startDate: '2023-11-01',
  endDate: '2023-11-30'
})
```

### 3. 组合查询测试
```javascript
await getOrdersListByAdmin({
  page: 1,
  size: 10,
  orderNo: 'WX2023',
  customerName: '张三',
  status: 'completed'
})
```

## 注意事项

1. ✅ 参数通过 `data` 传递(POST 请求体),不是 `params`(查询字符串)
2. ✅ 只传递有值的字段,避免空字符串或 null
3. ✅ 日期格式统一使用 `YYYY-MM-DD`
4. ✅ 添加了 console.log 便于调试,上线前可以删除
5. ✅ 错误处理已在响应拦截器中统一处理

## 相关文件

| 文件 | 说明 |
|------|------|
| `src/api/order.js` | API 函数定义 |
| `src/views/orders/status.vue` | 订单状态管理页面 |
| `src/views/orders/list.vue` | 订单列表页面 |
| `src/utils/request.js` | Axios 请求封装 |
| `src/config/index.js` | 配置文件 |
| `API_PARAMS_GUIDE.md` | API 参数详细指南 |

## 下一步

1. ✅ 确认后端接口是否正常返回数据
2. ✅ 在浏览器中测试订单列表和状态管理功能
3. ⏳ 根据实际返回的数据结构调整前端代码
4. ⏳ 删除模拟数据代码(mockOrders)
5. ⏳ 更新其他相关页面使用真实 API

## 联系方式

如有问题,请查看:
- `API_PARAMS_GUIDE.md` - 详细的 API 使用指南
- 浏览器开发者工具 Network 标签 - 查看实际请求
- 后端接口文档 - 确认最新的接口定义

