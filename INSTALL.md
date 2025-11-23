# 安装和运行指南

## 环境要求

- Node.js >= 16.0.0
- npm >= 7.0.0 或 yarn >= 1.22.0

## 安装步骤

### 1. 安装依赖

```bash
npm install
```

或使用 yarn:

```bash
yarn install
```

### 2. 启动开发服务器

```bash
npm run dev
```

或使用 yarn:

```bash
yarn dev
```

项目将在 http://localhost:3000 启动

### 3. 构建生产版本

```bash
npm run build
```

或使用 yarn:

```bash
yarn build
```

### 4. 预览生产构建

```bash
npm run preview
```

或使用 yarn:

```bash
yarn preview
```

## 测试账号

系统提供了以下测试账号供您使用:

| 角色 | 用户名 | 密码 |
|------|--------|------|
| 管理员 | admin | admin123 |
| 运营 | operator | operator123 |
| 财务 | finance | finance123 |

## 项目结构

```
src/
├── api/              # API接口
│   ├── auth.js       # 认证接口
│   ├── order.js      # 订单接口
│   ├── engineer.js   # 工程师接口
│   ├── customer.js   # 客户接口
│   ├── service.js    # 服务接口
│   ├── statistics.js # 统计接口
│   └── system.js     # 系统接口
├── assets/           # 静态资源
├── components/       # 通用组件
│   ├── PageHeader.vue    # 页面头部
│   └── SearchForm.vue    # 搜索表单
├── layouts/          # 布局组件
│   ├── MainLayout.vue    # 主布局
│   └── components/       # 布局子组件
│       ├── Header.vue    # 顶部导航
│       ├── Sidebar.vue   # 侧边栏
│       └── SidebarItem.vue # 侧边栏项
├── router/           # 路由配置
│   └── index.js
├── stores/           # Pinia状态管理
│   ├── app.js        # 应用状态
│   └── user.js       # 用户状态
├── styles/           # 全局样式
│   └── index.scss
├── utils/            # 工具函数
│   ├── index.js      # 通用工具
│   └── request.js    # HTTP请求
├── views/            # 页面组件
│   ├── dashboard/    # 首页
│   ├── orders/       # 订单管理
│   ├── engineers/    # 工程师管理
│   ├── customers/    # 客户管理
│   ├── services/     # 服务管理
│   ├── statistics/   # 数据统计
│   ├── system/       # 系统设置
│   ├── login/        # 登录页
│   └── error/        # 错误页
├── App.vue           # 根组件
└── main.js           # 入口文件
```

## 功能模块

### 1. 订单管理
- ✅ 订单列表(查看/筛选/详情)
- ✅ 订单状态变更(待接单/维修中/已完成/退款)
- ✅ 订单分配工程师
- ✅ 订单统计报表

### 2. 工程师管理
- ✅ 工程师列表(新增/编辑/删除)
- ✅ 资质审核
- ✅ 服务区域设置
- ✅ 接单权限管理
- ✅ 绩效统计

### 3. 客户管理
- ✅ 客户列表(查看/筛选)
- ✅ 客户标签(新客/老客/高价值)
- ✅ 投诉反馈处理

### 4. 服务管理
- ✅ 维修品类维护(新增/编辑维修项目、定价)
- ✅ 服务流程配置(自定义维修节点)

### 5. 数据统计
- ✅ 订单量/营收趋势图
- ✅ 工程师绩效排行
- ✅ 客户来源分析
- ✅ 服务满意度统计

### 6. 系统设置
- ✅ 角色权限管理(管理员/运营/财务等角色区分)
- ✅ 用户管理
- ✅ 通知模板配置(订单提醒、工程师派单通知)

## 技术特性

- 🎨 **现代化UI**: 基于 Element Plus 的精美界面
- 📱 **响应式设计**: 支持桌面端和移动端
- 🎯 **TypeScript支持**: 完整的类型定义(可选)
- 📊 **数据可视化**: 集成 ECharts 图表库
- 🔐 **权限管理**: 完善的角色权限控制
- 🌐 **国际化**: 支持多语言切换(可扩展)
- 🎭 **主题切换**: 支持亮色/暗色主题
- 📦 **组件自动导入**: 使用 unplugin-auto-import 和 unplugin-vue-components
- 🚀 **快速构建**: Vite 提供极速的开发体验

## 注意事项

1. **模拟数据**: 当前版本使用模拟数据,实际项目中需要对接真实的后端API
2. **API配置**: 在 `vite.config.js` 中配置代理地址,指向您的后端服务
3. **权限控制**: 路由守卫已配置,但需要根据实际业务调整权限判断逻辑
4. **图片资源**: 部分图片使用占位符,实际使用时需要替换为真实图片

## 常见问题

### 1. 端口被占用

如果 3000 端口被占用,可以在 `vite.config.js` 中修改端口号:

```javascript
server: {
  port: 3001, // 修改为其他端口
  // ...
}
```

### 2. 依赖安装失败

尝试清除缓存后重新安装:

```bash
rm -rf node_modules package-lock.json
npm install
```

### 3. 开发服务器启动慢

首次启动可能需要较长时间,Vite 会预构建依赖。后续启动会很快。

## 浏览器支持

- Chrome >= 87
- Firefox >= 78
- Safari >= 14
- Edge >= 88

## 联系方式

如有问题或建议,欢迎反馈!

