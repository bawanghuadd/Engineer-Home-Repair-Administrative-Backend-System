# 后端接口参数完整对照表

## 接口信息
- **地址**: `POST /engineer/order/orders/list`
- **参数数量**: 52 个
- **参数位置**: Query 参数 (但实际通过 POST Body 传递)

## 完整参数列表

### 1. 系统字段 (5个)
| 参数名 | 类型 | 说明 |
|--------|------|------|
| createBy | string | 创建者 |
| createTime | string | 创建时间 |
| updateBy | string | 更新者 |
| updateTime | string | 更新时间 |
| remark | string | 备注 |

### 2. 通用参数 (2个)
| 参数名 | 类型 | 说明 |
|--------|------|------|
| params.key.key | string | 参数key |
| id | integer | 订单ID |

### 3. 订单基本信息 (4个)
| 参数名 | 类型 | 说明 | 枚举值 |
|--------|------|------|--------|
| orderNo | string | 订单号 | - |
| orderType | integer | 订单类型 | 1-项目型 2-服务型 |
| serviceType | integer | 服务类型 | 1-集成服务 2-售后问题 3-售后工程 4-团队 |
| serviceItems | string | 服务项目 (JSON数组) | - |

### 4. 关联实体 (3个)
| 参数名 | 类型 | 说明 |
|--------|------|------|
| customerId | integer | 客户ID |
| engineerId | integer | 工程师ID |
| providerId | integer | 服务商ID |

### 5. 服务信息 (9个)
| 参数名 | 类型 | 说明 | 枚举值 |
|--------|------|------|--------|
| serviceMode | integer | 服务方式 | 1-线上 2-线下 |
| serviceTime | string | 期望服务时间 | - |
| estimatedDuration | string | 预计工期 | - |
| serviceAddress | string | 服务地址 | - |
| serviceProvince | string | 服务省份 | - |
| serviceCity | string | 服务城市 | - |
| serviceDistrict | string | 服务区县 | - |
| serviceLongitude | string | 服务地址经度 | - |
| serviceLatitude | string | 服务地址纬度 | - |

### 6. 金额相关 (7个)
| 参数名 | 类型 | 说明 |
|--------|------|------|
| budgetAmount | string | 预算金额 |
| actualAmount | string | 实际金额 |
| extraAmount | string | 额外费用 |
| totalAmount | string | 订单总金额 |
| platformFee | string | 平台服务费 |
| paymentFee | string | 支付手续费 |
| settlementAmount | string | 结算金额 |

### 7. 订单发起相关 (4个)
| 参数名 | 类型 | 说明 | 枚举值 |
|--------|------|------|--------|
| requirement | string | 需求说明 | - |
| publishMode | integer | 发布模式 | 1-公开 2-指定 |
| initiatorType | integer | 发起方类型 | 1-客户发起 2-平台发起 |
| initiatorId | integer | 发起人ID | - |

### 8. 订单状态相关 (4个)
| 参数名 | 类型 | 说明 | 枚举值 |
|--------|------|------|--------|
| isDraft | integer | 是否草稿 | 0-否 1-是 |
| status | integer | 订单状态 | 1-待付款 2-待接单 3-已接单 4-已签约 5-服务中 6-待验收 7-待验收 8-已完成 9-售后中 10-已取消 |
| cancelReason | string | 取消原因 | - |
| cancelBy | integer | 取消人ID | - |

### 9. 时间节点 (8个)
| 参数名 | 类型 | 说明 |
|--------|------|------|
| cancelledAt | string | 取消时间 |
| signedAt | string | 签约时间 |
| startedAt | string | 开始服务时间 |
| completedAt | string | 完成时间 |
| acceptedAt | string | 客户确认时间 |
| verifiedAt | string | 验收时间 |
| settledAt | string | 结算时间 |
| auditedAt | string | 审核时间 |

### 10. 审核相关 (4个)
| 参数名 | 类型 | 说明 | 枚举值 |
|--------|------|------|--------|
| auditType | integer | 审核类型 | 1-服务商审核 2-平台审核 |
| auditorId | integer | 审核人ID | - |
| auditResult | integer | 审核结果 | 1-通过 2-拒绝 |
| auditRemark | string | 审核备注 | - |

### 11. 创建/更新时间 (2个)
| 参数名 | 类型 | 说明 |
|--------|------|------|
| createdAt | string | 创建时间 |
| updatedAt | string | 更新时间 |

---

## 常用查询参数组合

### 1. 分页查询(最基础)
```javascript
{
  // 注意: 虽然接口定义了52个参数,但实际只需传有值的参数
  // 后端会忽略空值或使用默认值
}
```

### 2. 按订单号查询
```javascript
{
  orderNo: "WX202311210001"
}
```

### 3. 按客户查询
```javascript
{
  customerId: 100
}
```

### 4. 按工程师查询
```javascript
{
  engineerId: 200
}
```

### 5. 按状态查询
```javascript
{
  status: 2  // 待接单
}
```

### 6. 按时间范围查询
```javascript
{
  createdAt: "2023-11-01 00:00:00"  // 起始时间
  // 注意: 可能需要两个参数来表示时间范围
  // 具体看后端实现
}
```

### 7. 组合查询示例
```javascript
{
  status: 2,           // 待接单
  serviceType: 1,      // 集成服务
  serviceMode: 2,      // 线下服务
  engineerId: 200      // 指定工程师
}
```

---

## 前端实际使用建议

### 当前实现方式
```javascript
const requestData = {
  // 只传递有值的字段即可
}

// 基本查询条件
if (searchForm.orderNo) {
  requestData.orderNo = searchForm.orderNo
}

if (searchForm.customerId) {
  requestData.customerId = searchForm.customerId
}

if (searchForm.engineerId) {
  requestData.engineerId = searchForm.engineerId
}

if (searchForm.status) {
  requestData.status = searchForm.status  // 使用数字 1-10
}

// 时间范围 (根据后端实际字段名调整)
if (searchForm.dateRange?.length === 2) {
  requestData.startTime = searchForm.dateRange[0]
  requestData.endTime = searchForm.dateRange[1]
}

const response = await getOrdersListByAdmin(requestData)
```

---

## 状态值映射

### status - 订单状态
| 数值 | 说明 | 前端显示 |
|------|------|----------|
| 1 | 待付款 | 待付款 |
| 2 | 待接单 | 待接单 |
| 3 | 已接单 | 已接单 |
| 4 | 已签约 | 已签约 |
| 5 | 服务中 | 服务中 |
| 6 | 待验收 | 待验收 |
| 7 | 待验收 | 待验收 |
| 8 | 已完成 | 已完成 |
| 9 | 售后中 | 售后中 |
| 10 | 已取消 | 已取消 |

### 工具函数建议
```javascript
// src/utils/index.js
export function getOrderStatusText(status) {
  const statusMap = {
    1: '待付款',
    2: '待接单',
    3: '已接单',
    4: '已签约',
    5: '服务中',
    6: '待验收',
    7: '待验收',
    8: '已完成',
    9: '售后中',
    10: '已取消'
  }
  return statusMap[status] || '未知状态'
}

export function getOrderStatusType(status) {
  const typeMap = {
    1: 'warning',   // 待付款
    2: 'info',      // 待接单
    3: 'primary',   // 已接单
    4: 'primary',   // 已签约
    5: 'warning',   // 服务中
    6: 'warning',   // 待验收
    7: 'warning',   // 待验收
    8: 'success',   // 已完成
    9: 'warning',   // 售后中
    10: 'danger'    // 已取消
  }
  return typeMap[status] || 'info'
}

export function getServiceTypeText(type) {
  const typeMap = {
    1: '集成服务',
    2: '售后问题',
    3: '售后工程',
    4: '团队'
  }
  return typeMap[type] || '未知'
}

export function getServiceModeText(mode) {
  const modeMap = {
    1: '线上',
    2: '线下'
  }
  return modeMap[mode] || '未知'
}
```

---

## 注意事项

1. ✅ **参数都是可选的**: 虽然定义了52个参数,但都是可选的,只传有值的即可
2. ✅ **状态值使用数字**: status 字段使用数字 1-10,不是字符串
3. ✅ **ID字段使用数字**: customerId、engineerId 等使用数字类型
4. ✅ **金额字段使用字符串**: 金额相关字段使用字符串类型
5. ✅ **时间格式**: 时间字段格式可能需要与后端确认 (YYYY-MM-DD HH:mm:ss)
6. ⚠️ **分页参数**: 接口列表中没有看到 page/size 参数,可能在 Body 中另外传递

---

## 测试建议

### 1. 使用 Postman/Apifox 测试
```json
POST /engineer/order/orders/list
Content-Type: application/json

{
  "status": 2,
  "orderNo": "WX202311210001"
}
```

### 2. 查看浏览器 Network
- 打开 Chrome DevTools
- Network 标签
- 找到请求
- 查看 Payload 确认参数格式
- 查看 Response 确认返回数据结构

### 3. 后端日志
- 联系后端同事查看请求日志
- 确认参数是否正确接收
- 确认返回数据结构

---

## 相关文件

- `src/api/order.js` - API 函数定义
- `src/views/orders/status.vue` - 订单状态管理
- `src/views/orders/list.vue` - 订单列表
- `src/utils/index.js` - 工具函数
- `API_PARAMS_GUIDE.md` - 详细参数指南

