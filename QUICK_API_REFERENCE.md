# 订单列表 API 快速参考

## 🔗 接口信息

```
POST /engineer/order/orders/list
Content-Type: application/json
```

## 📝 参数说明

### 必填参数
| 参数 | 类型 | 说明 |
|------|------|------|
| page | Number | 页码,从 1 开始 |
| size | Number | 每页数量 |

### 可选参数
| 参数 | 类型 | 说明 | 示例 |
|------|------|------|------|
| orderNo | String | 订单编号 | "WX202311210001" |
| customerName | String | 客户姓名 | "张三" |
| customerPhone | String | 客户电话 | "13800138000" |
| engineerId | String | 工程师ID | "ENG001" |
| engineerName | String | 工程师姓名 | "李工" |
| status | String | 订单状态 | "pending" |
| serviceType | String | 服务类型 | "家电维修" |
| startDate | String | 开始日期 | "2023-11-01" |
| endDate | String | 结束日期 | "2023-11-30" |
| sortField | String | 排序字段 | "createTime" |
| sortOrder | String | 排序方式 | "desc" |

## 📋 订单状态枚举

| 值 | 说明 |
|----|------|
| `pending_quote_review` | 待审核(报价) |
| `pending_payment` | 待付款 |
| `paid` | 已付款 |
| `pending` | 待接单 |
| `accepting` | 接单中 |
| `communicating` | 沟通中 |
| `processing` | 维修中 |
| `pending_review` | 待审核(完工) |
| `completed` | 已完成 |
| `cancelled` | 已取消 |
| `refunded` | 已退款 |

## 💻 代码示例

### 基础查询
```javascript
const data = {
  page: 1,
  size: 10
}
await getOrdersListByAdmin(data)
```

### 带筛选条件
```javascript
const data = {
  page: 1,
  size: 10,
  orderNo: 'WX202311210001',
  status: 'pending',
  startDate: '2023-11-01',
  endDate: '2023-11-30'
}
await getOrdersListByAdmin(data)
```

## 📤 请求示例

```json
{
  "page": 1,
  "size": 10,
  "orderNo": "WX202311210001",
  "customerName": "张三",
  "status": "pending",
  "startDate": "2023-11-01",
  "endDate": "2023-11-30"
}
```

## 📥 响应示例

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "list": [
      {
        "id": "1",
        "orderNo": "WX202311210001",
        "customerName": "张三",
        "customerPhone": "13800138000",
        "serviceType": "家电维修",
        "engineerName": "李工",
        "amount": 500,
        "status": "pending",
        "createTime": "2023-11-21 10:00:00"
      }
    ],
    "total": 100,
    "page": 1,
    "size": 10
  }
}
```

## 🐛 调试方法

### 1. 控制台日志
```javascript
console.log('请求参数:', requestData)
const response = await getOrdersListByAdmin(requestData)
console.log('响应数据:', response)
```

### 2. 浏览器 DevTools
1. 按 F12 打开开发者工具
2. Network 选项卡
3. 找到 `/engineer/order/orders/list`
4. 查看 **Payload** (请求参数)
5. 查看 **Response** (响应数据)

## ⚠️ 注意事项

1. ✅ 使用 **POST** 方法,参数放在 **请求体(data)**
2. ✅ 只传递有值的参数,避免空字符串或 null
3. ✅ 日期格式: **YYYY-MM-DD**
4. ✅ 页码从 **1** 开始

## 📂 相关文件

- `src/api/order.js` - API 定义
- `src/views/orders/status.vue` - 订单状态页面
- `src/views/orders/list.vue` - 订单列表页面
- `API_PARAMS_GUIDE.md` - 详细文档

