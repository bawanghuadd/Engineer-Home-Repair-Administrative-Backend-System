# API 参数传递指南

## 订单列表接口说明

### 接口地址
```
POST /engineer/order/orders/list
```

### 参数传递方式
该接口使用 **POST** 方法,参数通过 **请求体(Request Body)** 以 **JSON 格式** 传递。

### 当前实现

#### API 函数定义 (`src/api/order.js`)
```javascript
export function getOrdersListByAdmin(data) {
  return request({
    url: '/engineer/order/orders/list',
    method: 'post',
    data  // 参数作为请求体传递
  })
}
```

#### 前端调用示例 (`src/views/orders/status.vue`)
```javascript
const requestData = {
  page: 1,           // 必填:页码
  size: 10,          // 必填:每页数量
  orderNo: 'xxx',    // 可选:订单编号
  customerName: 'xxx', // 可选:客户姓名
  status: 'pending',   // 可选:订单状态
  startDate: '2023-01-01', // 可选:开始日期
  endDate: '2023-12-31'    // 可选:结束日期
}

const response = await getOrdersListByAdmin(requestData)
```

### 支持的查询参数(完整列表)

#### 基础信息字段
| 参数名 | 类型 | 说明 | 示例 |
|--------|------|------|------|
| createBy | String | 创建者 | "admin" |
| createTime | String | 创建时间 | "2023-11-21 10:00:00" |
| updateBy | String | 更新者 | "admin" |
| updateTime | String | 更新时间 | "2023-11-21 10:00:00" |
| remark | String | 备注 | "备注信息" |

#### 订单核心字段
| 参数名 | 类型 | 说明 | 示例 |
|--------|------|------|------|
| id | Number | 订单ID | 1 |
| orderNo | String | 订单号 | "WX202311210001" |
| orderType | Number | 订单类型: 1-项目型 2-服务型 | 1 |
| serviceType | Number | 服务类型: 1-集成服务 2-售后问题 3-售后工程 4-团队 | 1 |
| serviceItems | String | 服务项目 (JSON数组) | "[{\"name\":\"维修\"}]" |

#### 关联实体字段
| 参数名 | 类型 | 说明 | 示例 |
|--------|------|------|------|
| customerId | Number | 客户ID | 100 |
| engineerId | Number | 工程师ID | 200 |
| providerId | Number | 服务商ID | 300 |

#### 服务信息字段
| 参数名 | 类型 | 说明 | 示例 |
|--------|------|------|------|
| serviceMode | Number | 服务方式: 1-线上 2-线下 | 2 |
| serviceTime | String | 期望服务时间 | "2023-11-25 14:00:00" |
| estimatedDuration | String | 预计工期 | "2小时" |
| serviceAddress | String | 服务地址 | "北京市朝阳区xxx" |
| serviceProvince | String | 服务省份 | "北京市" |
| serviceCity | String | 服务城市 | "北京市" |
| serviceDistrict | String | 服务区县 | "朝阳区" |
| serviceLongitude | String | 服务地址经度 | "116.407526" |
| serviceLatitude | String | 服务地址纬度 | "39.904030" |

#### 金额字段
| 参数名 | 类型 | 说明 | 示例 |
|--------|------|------|------|
| budgetAmount | String | 预算金额 | "500.00" |
| actualAmount | String | 实际金额 | "480.00" |
| extraAmount | String | 额外费用 | "20.00" |
| totalAmount | String | 订单总金额 | "500.00" |
| platformFee | String | 平台服务费 | "50.00" |
| paymentFee | String | 支付手续费 | "5.00" |
| settlementAmount | String | 结算金额 | "445.00" |

#### 订单状态字段
| 参数名 | 类型 | 说明 | 示例 |
|--------|------|------|------|
| requirement | String | 需求说明 | "冰箱不制冷" |
| publishMode | Number | 发布模式: 1-公开 2-指定 | 1 |
| initiatorType | Number | 发起方类型: 1-客户发起 2-平台发起 | 1 |
| initiatorId | Number | 发起人ID | 100 |
| isDraft | Number | 是否草稿: 0-否 1-是 | 0 |
| status | Number | 订单状态: 1-待付款 2-待接单 3-已接单 4-已签约 5-服务中 6-待验收 7-待验收 8-已完成 9-售后中 10-已取消 | 2 |

#### 取消相关字段
| 参数名 | 类型 | 说明 | 示例 |
|--------|------|------|------|
| cancelReason | String | 取消原因 | "客户取消" |
| cancelBy | Number | 取消人ID | 100 |
| cancelledAt | String | 取消时间 | "2023-11-21 15:00:00" |

#### 时间节点字段
| 参数名 | 类型 | 说明 | 示例 |
|--------|------|------|------|
| signedAt | String | 签约时间 | "2023-11-21 10:00:00" |
| startedAt | String | 开始服务时间 | "2023-11-21 14:00:00" |
| completedAt | String | 完成时间 | "2023-11-21 16:00:00" |
| acceptedAt | String | 客户确认时间 | "2023-11-21 16:30:00" |
| verifiedAt | String | 验收时间 | "2023-11-21 17:00:00" |
| settledAt | String | 结算时间 | "2023-11-22 10:00:00" |
| createdAt | String | 创建时间 | "2023-11-21 09:00:00" |
| updatedAt | String | 更新时间 | "2023-11-21 09:00:00" |

#### 审核相关字段
| 参数名 | 类型 | 说明 | 示例 |
|--------|------|------|------|
| auditType | Number | 审核类型: 1-服务商审核 2-平台审核 | 2 |
| auditorId | Number | 审核人ID | 500 |
| auditResult | Number | 审核结果: 1-通过 2-拒绝 | 1 |
| auditRemark | String | 审核备注 | "审核通过" |
| auditedAt | String | 审核时间 | "2023-11-21 10:30:00" |

### 订单状态枚举值

| status 值 | 说明 |
|--------|------|
| 1 | 待付款 |
| 2 | 待接单 |
| 3 | 已接单 |
| 4 | 已签约 |
| 5 | 服务中 |
| 6 | 待验收 |
| 7 | 待验收 |
| 8 | 已完成 |
| 9 | 售后中 |
| 10 | 已取消 |

### 其他枚举值

#### orderType - 订单类型
| 值 | 说明 |
|----|------|
| 1 | 项目型 |
| 2 | 服务型 |

#### serviceType - 服务类型
| 值 | 说明 |
|----|------|
| 1 | 集成服务 |
| 2 | 售后问题 |
| 3 | 售后工程 |
| 4 | 团队 |

#### serviceMode - 服务方式
| 值 | 说明 |
|----|------|
| 1 | 线上 |
| 2 | 线下 |

#### publishMode - 发布模式
| 值 | 说明 |
|----|------|
| 1 | 公开 |
| 2 | 指定 |

#### initiatorType - 发起方类型
| 值 | 说明 |
|----|------|
| 1 | 客户发起 |
| 2 | 平台发起 |

#### isDraft - 是否草稿
| 值 | 说明 |
|----|------|
| 0 | 否 |
| 1 | 是 |

#### auditType - 审核类型
| 值 | 说明 |
|----|------|
| 1 | 服务商审核 |
| 2 | 平台审核 |

#### auditResult - 审核结果
| 值 | 说明 |
|----|------|
| 1 | 通过 |
| 2 | 拒绝 |

### 请求示例

#### 1. 基础分页查询
```javascript
const data = {
  page: 1,
  size: 10
}
await getOrdersListByAdmin(data)
```

#### 2. 按订单编号查询
```javascript
const data = {
  page: 1,
  size: 10,
  orderNo: 'ORD20231121001'
}
await getOrdersListByAdmin(data)
```

#### 3. 按状态和日期范围查询
```javascript
const data = {
  page: 1,
  size: 10,
  status: 'pending',
  startDate: '2023-11-01',
  endDate: '2023-11-30'
}
await getOrdersListByAdmin(data)
```

#### 4. 组合查询
```javascript
const data = {
  page: 1,
  size: 10,
  customerName: '张三',
  status: 'completed',
  startDate: '2023-01-01',
  endDate: '2023-12-31',
  sortField: 'createTime',
  sortOrder: 'desc'
}
await getOrdersListByAdmin(data)
```

### 响应数据格式

```javascript
{
  code: 200,
  message: "success",
  data: {
    list: [       // 或 records: [...]
      {
        id: "1",
        orderNo: "ORD20231121001",
        customerName: "张三",
        customerPhone: "13800138000",
        serviceType: "空调维修",
        engineerName: "李工",
        amount: 500,
        status: "pending",
        createTime: "2023-11-21 10:00:00"
      }
      // ... 更多订单
    ],
    total: 100,   // 总记录数
    page: 1,      // 当前页码
    size: 10      // 每页数量
  }
}
```

### 调试建议

1. **查看请求参数**: 在调用接口前,使用 `console.log` 打印参数
   ```javascript
   console.log('请求参数:', requestData)
   const response = await getOrdersListByAdmin(requestData)
   ```

2. **查看响应数据**: 打印响应结果
   ```javascript
   console.log('响应数据:', response)
   ```

3. **使用浏览器开发者工具**:
   - 打开 Network 选项卡
   - 筛选 XHR/Fetch 请求
   - 找到 `/engineer/order/orders/list` 请求
   - 查看 Headers > Request Payload 确认发送的参数
   - 查看 Response 确认返回的数据

4. **使用 Postman/Apifox 测试**: 先用工具测试接口,确认参数格式正确

### 常见问题

#### Q1: 为什么接口显示 52 个参数?
A: 这可能是因为:
- 后端框架(如 Spring Boot)自动展开了对象的所有字段
- 包含了所有可选字段的定义
- 实际使用时,只需要传递有值的字段即可

#### Q2: 参数应该用 params 还是 data?
A: 
- **GET 请求**: 使用 `params`(查询字符串)
- **POST 请求**: 使用 `data`(请求体)
- 本接口使用 POST,所以用 `data`

#### Q3: 如何处理空值?
A: 建议只传递有值的字段:
```javascript
// ✅ 推荐
const requestData = { page: 1, size: 10 }
if (orderNo) requestData.orderNo = orderNo

// ❌ 不推荐
const requestData = { 
  page: 1, 
  size: 10, 
  orderNo: '',  // 空字符串可能导致查询问题
  status: null  // null 值可能导致问题
}
```

#### Q4: 日期格式要求?
A: 使用 `YYYY-MM-DD` 格式,如 `2023-11-21`
```javascript
// Element Plus DatePicker 配置
<el-date-picker
  v-model="dateRange"
  type="daterange"
  value-format="YYYY-MM-DD"  // 设置输出格式
/>
```

### 扩展参数

如果后端接口还支持其他参数,可以在调用时直接添加:

```javascript
const requestData = {
  page: pagination.page,
  size: pagination.size,
  // ... 现有参数
  
  // 可扩展的额外参数
  minAmount: 100,        // 最小金额
  maxAmount: 1000,       // 最大金额
  region: '北京',        // 地区
  priority: 'high',      // 优先级
  // ... 更多参数
}
```

### 相关文件

- API 定义: `src/api/order.js`
- 调用示例: `src/views/orders/status.vue`
- 请求工具: `src/utils/request.js`
- 配置文件: `src/config/index.js`

