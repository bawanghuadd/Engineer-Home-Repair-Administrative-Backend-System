# 开发指南

## 当前项目状态

### ✅ 已完成的核心功能
1. **项目基础架构** - 完整的Vue3 + Element Plus项目结构
2. **路由系统** - 所有功能模块的路由已配置完成
3. **API接口** - 所有模块的API接口已定义
4. **状态管理** - Pinia store配置完成
5. **通用组件** - PageHeader、SearchForm等复用组件
6. **布局系统** - 主布局、侧边栏、顶部导航
7. **登录认证** - 完整的登录流程(使用模拟数据)

### 📋 已实现的页面(可直接使用)
- ✅ 登录页面
- ✅ 首页仪表盘
- ✅ 订单列表
- ✅ 订单详情
- ✅ 工程师列表
- ✅ 工程师认证审核
- ✅ 工程师绩效统计
- ✅ 客户列表
- ✅ 投诉反馈(原客户投诉)
- ✅ 服务品类管理
- ✅ 服务流程配置
- ✅ 订单统计
- ✅ 营收统计
- ✅ 客户来源分析
- ✅ 服务满意度统计
- ✅ 用户管理
- ✅ 角色权限管理
- ✅ 通知模板管理
- ✅ 供应商列表
- ✅ 供应商审核

### 📝 待开发的页面(已有路由和API)

#### 供应商管理
- `src/views/suppliers/admins.vue` - 供应商管理员管理

#### 客户管理
- `src/views/customers/orders.vue` - 客户订单统计

#### 工程师管理
- `src/views/engineers/reputation.vue` - 信誉分管理
- `src/views/engineers/skills.vue` - 技能标签管理

#### 订单管理
- `src/views/orders/publish.vue` - 平台发布订单
- `src/views/orders/complaints.vue` - 订单投诉处理

#### 客服功能
- `src/views/customer-service/chat.vue` - 在线客服对话
- `src/views/customer-service/tickets.vue` - 客服工单管理

#### 权限管理
- `src/views/system/permissions.vue` - 权限设置
- `src/views/system/logs.vue` - 操作日志

#### 数据汇总
- `src/views/statistics/overview.vue` - 数据概览
- `src/views/statistics/engineers.vue` - 工程师活跃度
- `src/views/statistics/region.vue` - 区域分布
- `src/views/statistics/service-type.vue` - 服务类型占比

#### 系统管理
- `src/views/platform/messages.vue` - 系统消息
- `src/views/platform/announcements.vue` - 平台公告
- `src/views/platform/help-center.vue` - 帮助中心
- `src/views/platform/settings.vue` - 系统配置

## 快速开发新页面

### 步骤1: 选择合适的模板

根据页面类型选择参考模板:

#### 列表页面模板
参考: `src/views/orders/list.vue` 或 `src/views/engineers/list.vue`

包含:
- PageHeader(标题和操作按钮)
- SearchForm(搜索筛选)
- el-table(数据表格)
- el-pagination(分页)
- el-dialog(新增/编辑弹窗)

#### 详情页面模板
参考: `src/views/orders/detail.vue`

包含:
- PageHeader(标题和返回按钮)
- el-descriptions(信息展示)
- el-timeline(流程时间线)
- 操作按钮区域

#### 审核页面模板
参考: `src/views/engineers/review.vue` 或 `src/views/suppliers/review.vue`

包含:
- el-tabs(待审核/已审核)
- el-table(审核列表)
- el-dialog(审核对话框)

#### 统计页面模板
参考: `src/views/statistics/orders.vue`

包含:
- 统计卡片
- ECharts图表
- 数据筛选

### 步骤2: 复制模板代码

```bash
# 例如:创建工程师信誉分管理页面
cp src/views/engineers/list.vue src/views/engineers/reputation.vue
```

### 步骤3: 修改页面内容

1. **修改PageHeader**
```vue
<PageHeader title="信誉分管理" description="管理工程师信誉分" />
```

2. **修改搜索表单**
```vue
<el-form-item label="工程师姓名">
  <el-input v-model="searchForm.name" placeholder="请输入工程师姓名" clearable />
</el-form-item>
```

3. **修改表格列**
```vue
<el-table-column prop="name" label="工程师姓名" width="120" />
<el-table-column prop="reputation" label="当前信誉分" width="120" />
```

4. **修改模拟数据**
```javascript
const mockData = [
  {
    id: 1,
    name: '张工',
    reputation: 95,
    // ... 其他字段
  }
]
```

### 步骤4: 测试页面

1. 启动开发服务器
```bash
npm run dev
```

2. 在浏览器中访问对应路由
```
http://localhost:3000/engineers/reputation
```

## 开发技巧

### 1. 使用已定义的API

所有API接口都已在 `src/api/` 目录下定义:

```javascript
// 导入API
import { getEngineerList } from '@/api/engineer'

// 使用API(当前返回模拟数据)
const fetchData = async () => {
  // 实际项目中会调用真实API
  // const res = await getEngineerList(params)
  
  // 当前使用模拟数据
  await new Promise(resolve => setTimeout(resolve, 500))
  list.value = mockData
}
```

### 2. 使用工具函数

```javascript
import { formatDate, formatMoney } from '@/utils'

// 格式化日期
formatDate('2023-11-21 10:30:00') // 2023-11-21 10:30:00

// 格式化金额
formatMoney(12345.67) // ¥12,345.67
```

### 3. 使用通用组件

```vue
<!-- 页面头部 -->
<PageHeader title="页面标题" description="页面描述">
  <template #extra>
    <el-button type="primary">操作按钮</el-button>
  </template>
</PageHeader>

<!-- 搜索表单 -->
<SearchForm :form-data="searchForm" @search="handleSearch" @reset="handleReset">
  <el-form-item label="搜索项">
    <el-input v-model="searchForm.keyword" />
  </el-form-item>
</SearchForm>
```

### 4. 图表开发

参考 `src/views/statistics/orders.vue`:

```javascript
import * as echarts from 'echarts'

const chartRef = ref(null)

const initChart = () => {
  const chart = echarts.init(chartRef.value)
  const option = {
    // ECharts配置
  }
  chart.setOption(option)
}

onMounted(() => {
  initChart()
})
```

## 常见问题

### Q1: 如何添加新的菜单项?

修改 `src/router/index.js`,在对应的children数组中添加路由配置:

```javascript
{
  path: 'new-page',
  name: 'NewPage',
  component: () => import('@/views/xxx/new-page.vue'),
  meta: { title: '新页面' }
}
```

### Q2: 如何修改侧边栏图标?

在路由的meta中设置icon属性(使用Element Plus图标名称):

```javascript
meta: { title: '菜单名称', icon: 'User' }
```

### Q3: 如何对接真实API?

1. 在 `vite.config.js` 中配置后端代理地址
2. 将页面中的模拟数据替换为API调用
3. 根据后端返回的数据结构调整前端代码

### Q4: 如何添加权限控制?

在路由meta中添加权限标识:

```javascript
meta: { 
  title: '页面标题',
  permission: 'user:add' // 权限标识
}
```

然后在路由守卫中检查权限:

```javascript
router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  if (to.meta.permission && !userStore.hasPermission(to.meta.permission)) {
    ElMessage.error('无权限访问')
    next(false)
  } else {
    next()
  }
})
```

## 代码规范

### 1. 文件命名
- 组件文件: PascalCase (如: `PageHeader.vue`)
- 页面文件: kebab-case (如: `order-list.vue`)
- JS文件: camelCase (如: `request.js`)

### 2. 变量命名
- 普通变量: camelCase
- 常量: UPPER_SNAKE_CASE
- 组件名: PascalCase

### 3. 注释规范
```javascript
/**
 * 函数说明
 * @param {Type} paramName 参数说明
 * @returns {Type} 返回值说明
 */
function functionName(paramName) {
  // 实现
}
```

## 性能优化建议

1. **路由懒加载** - 已实现
2. **组件按需导入** - 已配置unplugin-vue-components
3. **图片懒加载** - 可使用v-lazy指令
4. **虚拟滚动** - 长列表可使用el-virtual-list
5. **数据缓存** - 使用Pinia持久化插件

## 部署说明

### 开发环境
```bash
npm run dev
```

### 生产构建
```bash
npm run build
```

构建产物在 `dist` 目录,可直接部署到静态服务器。

### Nginx配置示例
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        root /path/to/dist;
        try_files $uri $uri/ /index.html;
    }
    
    location /api {
        proxy_pass http://backend-server:8080;
    }
}
```

## 获取帮助

- 查看 `FEATURES.md` 了解完整功能列表
- 查看 `INSTALL.md` 了解安装和运行
- 查看 `PROJECT_SUMMARY.md` 了解项目架构

如有问题,欢迎随时咨询!

