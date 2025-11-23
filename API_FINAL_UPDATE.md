# API 参数对接完成总结

## 📅 更新时间
2023-11-21

## 🎯 更新目标
根据后端实际接口参数(52个参数),完成前端参数传递的规范化对接。

---

## ✅ 已完成的工作

### 1. API 函数更新
**文件**: `src/api/order.js`

✅ 更新了 `getOrdersListByAdmin` 函数的完整文档注释
- 包含全部 52 个参数的详细说明
- 标注了每个参数的类型和用途
- 列出了所有枚举值的含义

```javascript
export function getOrdersListByAdmin(data) {
  return request({
    url: '/engineer/order/orders/list',
    method: 'post',
    data  // 参数通过 POST Body 传递
  })
}
```

### 2. 订单状态页面更新
**文件**: `src/views/orders/status.vue`

✅ 更新了状态选择器,使用正确的数字状态值:
```vue
<el-select v-model="searchForm.status">
  <el-option label="待付款" :value="1" />
  <el-option label="待接单" :value="2" />
  <el-option label="已接单" :value="3" />
  <!-- ... 更多状态 -->
</el-select>
```

✅ 保持了正确的参数传递方式:
```javascript
const requestData = {
  // 只传有值的字段
}
if (searchForm.status) {
  requestData.status = searchForm.status  // 现在是数字类型
}
```

### 3. 订单列表页面更新
**文件**: `src/views/orders/list.vue`

✅ 从模拟数据切换到真实 API 调用
✅ 更新了状态选择器,使用数字状态值
✅ 实现了与 status.vue 一致的参数传递逻辑

### 4. 文档创建

#### ✅ BACKEND_API_PARAMS.md (新建)
**完整的后端接口参数对照表**
- 52个参数的详细分类说明
- 所有枚举值的完整列表
- 常用查询参数组合示例
- 前端使用建议和工具函数
- 状态值映射表

#### ✅ API_PARAMS_GUIDE.md (更新)
**详细的API参数使用指南**
- 更新了完整的参数列表
- 添加了所有枚举值说明
- 提供了请求响应示例
- 包含调试方法和常见问题

#### ✅ QUICK_API_REFERENCE.md
**快速参考卡片** (保留原有内容供快速查阅)

---

## 📊 接口参数详情

### 接口地址
```
POST /engineer/order/orders/list
```

### 参数总数: 52个

#### 参数分类统计:
1. 系统字段: 5个 (createBy, createTime, updateBy, updateTime, remark)
2. 通用参数: 2个 (params.key.key, id)
3. 订单基本信息: 4个 (orderNo, orderType, serviceType, serviceItems)
4. 关联实体: 3个 (customerId, engineerId, providerId)
5. 服务信息: 9个 (serviceMode, serviceTime, serviceAddress, etc.)
6. 金额相关: 7个 (budgetAmount, actualAmount, totalAmount, etc.)
7. 订单发起: 4个 (requirement, publishMode, initiatorType, etc.)
8. 订单状态: 4个 (isDraft, status, cancelReason, cancelBy)
9. 时间节点: 8个 (signedAt, startedAt, completedAt, etc.)
10. 审核相关: 4个 (auditType, auditorId, auditResult, auditRemark)
11. 创建/更新: 2个 (createdAt, updatedAt)

---

## 🔢 状态值映射(重要!)

### status - 订单状态 (使用数字)
| 值 | 说明 | Element Plus Tag类型 |
|----|------|---------------------|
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

### 其他枚举值
- **orderType**: 1-项目型, 2-服务型
- **serviceType**: 1-集成服务, 2-售后问题, 3-售后工程, 4-团队
- **serviceMode**: 1-线上, 2-线下
- **publishMode**: 1-公开, 2-指定
- **initiatorType**: 1-客户发起, 2-平台发起
- **isDraft**: 0-否, 1-是
- **auditType**: 1-服务商审核, 2-平台审核
- **auditResult**: 1-通过, 2-拒绝

---

## 💻 前端使用示例

### 1. 基础查询(推荐方式)
```javascript
// 只传有值的参数
const requestData = {}

if (searchForm.orderNo) {
  requestData.orderNo = searchForm.orderNo
}

if (searchForm.status) {
  requestData.status = searchForm.status  // 数字 1-10
}

if (searchForm.customerId) {
  requestData.customerId = searchForm.customerId  // 数字
}

const response = await getOrdersListByAdmin(requestData)
```

### 2. 组合查询示例
```javascript
const requestData = {
  status: 2,           // 待接单
  serviceType: 1,      // 集成服务
  serviceMode: 2,      // 线下
  engineerId: 200      // 指定工程师
}

const response = await getOrdersListByAdmin(requestData)
```

### 3. 状态显示
```vue
<el-tag :type="getOrderStatusType(row.status)">
  {{ getOrderStatusText(row.status) }}
</el-tag>
```

---

## ⚠️ 重要注意事项

### 1. 数据类型要严格匹配
✅ **正确**:
```javascript
{
  status: 2,          // 数字
  customerId: 100,    // 数字
  engineerId: 200,    // 数字
  orderNo: "WX001"    // 字符串
}
```

❌ **错误**:
```javascript
{
  status: "2",        // 字符串(应该是数字)
  customerId: "100"   // 字符串(应该是数字)
}
```

### 2. 只传有值的参数
✅ **推荐**:
```javascript
const data = {}
if (orderNo) data.orderNo = orderNo
if (status) data.status = status
```

❌ **不推荐**:
```javascript
const data = {
  orderNo: "",      // 空字符串
  status: null,     // null值
  customerId: undefined  // undefined
}
```

### 3. 时间格式
- 可能需要使用: `YYYY-MM-DD HH:mm:ss`
- 具体格式需要与后端确认

### 4. 分页参数
⚠️ 注意: 接口参数列表中没有看到 `page` 和 `size` 参数
- 可能在 Body 的其他位置传递
- 或者使用不同的参数名(如 `pageNum`, `pageSize`)
- **建议**: 与后端确认分页参数的具体名称和传递方式

---

## 🧪 测试清单

### 1. 基础功能测试
- [ ] 不带任何参数查询(获取全部数据)
- [ ] 按订单号查询
- [ ] 按客户ID查询
- [ ] 按工程师ID查询
- [ ] 按状态查询
- [ ] 组合条件查询

### 2. 状态值测试
- [ ] 验证状态为数字类型(1-10)
- [ ] 验证状态显示正确的文本
- [ ] 验证状态显示正确的颜色标签

### 3. 数据类型测试
- [ ] ID字段使用数字类型
- [ ] 状态字段使用数字类型
- [ ] 金额字段使用字符串类型
- [ ] 时间字段格式正确

### 4. 响应数据测试
- [ ] 验证返回数据结构
- [ ] 验证分页信息(total, page, size)
- [ ] 验证列表数据字段完整性

---

## 🔧 调试方法

### 1. 浏览器 Console
```javascript
// 在 fetchOrderList 函数中已添加
console.log('请求参数:', requestData)
console.log('响应数据:', response)
```

### 2. Network 面板
1. 按 F12 打开开发者工具
2. 切换到 Network 标签
3. 找到 `/engineer/order/orders/list` 请求
4. 查看 **Payload** 标签(请求参数)
5. 查看 **Response** 标签(响应数据)

### 3. Postman/Apifox 测试
```json
POST /engineer/order/orders/list
Content-Type: application/json

{
  "orderNo": "WX202311210001",
  "status": 2,
  "customerId": 100
}
```

---

## 📁 相关文件清单

### 代码文件
- ✅ `src/api/order.js` - API 函数定义
- ✅ `src/views/orders/status.vue` - 订单状态管理
- ✅ `src/views/orders/list.vue` - 订单列表
- `src/utils/index.js` - 工具函数(建议添加状态映射函数)
- `src/utils/request.js` - 请求封装
- `src/config/index.js` - 配置文件

### 文档文件
- ✅ `BACKEND_API_PARAMS.md` - **完整参数对照表**(新建)
- ✅ `API_PARAMS_GUIDE.md` - 详细使用指南(更新)
- ✅ `QUICK_API_REFERENCE.md` - 快速参考
- ✅ `API_FINAL_UPDATE.md` - 本文档

---

## 🎯 后续建议

### 1. 工具函数优化
在 `src/utils/index.js` 中添加:
```javascript
// 状态映射函数
export function getOrderStatusText(status) { ... }
export function getOrderStatusType(status) { ... }
export function getServiceTypeText(type) { ... }
export function getServiceModeText(mode) { ... }
```

### 2. 分页参数确认
**重要**: 与后端确认分页参数
- 参数名称: `page/size` 还是 `pageNum/pageSize`?
- 传递位置: Body 还是 Query?
- 页码起始: 从 0 还是从 1?

### 3. 响应数据结构确认
确认返回数据的具体结构:
```javascript
{
  code: 200,
  message: "success",
  data: {
    list: [...],     // 或 records: [...]
    total: 100,
    page: 1,
    size: 10
  }
}
```

### 4. 删除模拟数据
待接口调通后,删除页面中的 mockOrders 等模拟数据。

---

## ✨ 总结

1. ✅ **API 函数**: 已完整注释 52 个参数
2. ✅ **状态值**: 已更新为数字类型(1-10)
3. ✅ **参数传递**: 采用按需传递方式,只传有值的字段
4. ✅ **文档齐全**: 创建了完整的参数对照表和使用指南
5. ✅ **代码规范**: 通过 linter 检查,无错误
6. ⚠️ **待确认**: 分页参数的具体传递方式需与后端确认

**现在可以开始测试接口了!** 🚀

如有问题,请参考:
- `BACKEND_API_PARAMS.md` - 查看完整参数列表
- 浏览器 DevTools Network - 查看实际请求
- 联系后端同事 - 确认参数格式和响应结构

