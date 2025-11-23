import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'

NProgress.configure({ showSpinner: false })

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: { title: '登录', requiresAuth: false }
  },
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    redirect: '/dashboard',
    meta: { requiresAuth: true },
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '首页', icon: 'DataLine' }
      },
      {
        path: 'orders',
        name: 'Orders',
        redirect: '/orders/list',
        meta: { title: '订单管理', icon: 'Document' },
        children: [
          {
            path: 'list',
            name: 'OrderList',
            component: () => import('@/views/orders/list.vue'),
            meta: { title: '订单列表' }
          },
          {
            path: 'detail/:id',
            name: 'OrderDetail',
            component: () => import('@/views/orders/detail.vue'),
            meta: { title: '订单详情', hidden: true }
          },
          {
            path: 'status',
            name: 'OrderStatus',
            component: () => import('@/views/orders/status.vue'),
            meta: { title: '订单状态变更' }
          },
          {
            path: 'publish',
            name: 'OrderPublish',
            component: () => import('@/views/orders/publish.vue'),
            meta: { title: '平台发布订单' }
          },
          {
            path: 'complaints',
            name: 'OrderComplaints',
            component: () => import('@/views/orders/complaints.vue'),
            meta: { title: '订单投诉' }
          }
        ]
      },
      {
        path: 'engineers',
        name: 'Engineers',
        redirect: '/engineers/list',
        meta: { title: '工程师管理', icon: 'User' },
        children: [
          {
            path: 'list',
            name: 'EngineerList',
            component: () => import('@/views/engineers/list.vue'),
            meta: { title: '工程师列表' }
          },
          {
            path: 'review',
            name: 'EngineerReview',
            component: () => import('@/views/engineers/review.vue'),
            meta: { title: '认证审核' }
          },
          {
            path: 'status',
            name: 'EngineerStatus',
            component: () => import('@/views/engineers/status.vue'),
            meta: { title: '状态控制' }
          },
          {
            path: 'reputation',
            name: 'EngineerReputation',
            component: () => import('@/views/engineers/reputation.vue'),
            meta: { title: '信誉分管理' }
          },
          {
            path: 'skills',
            name: 'EngineerSkills',
            component: () => import('@/views/engineers/skills.vue'),
            meta: { title: '技能标签' }
          },
          {
            path: 'performance',
            name: 'EngineerPerformance',
            component: () => import('@/views/engineers/performance.vue'),
            meta: { title: '活跃度统计' }
          }
        ]
      },
      {
        path: 'suppliers',
        name: 'Suppliers',
        redirect: '/suppliers/list',
        meta: { title: '供应商管理', icon: 'OfficeBuilding' },
        children: [
          {
            path: 'list',
            name: 'SupplierList',
            component: () => import('@/views/suppliers/list.vue'),
            meta: { title: '供应商列表' }
          },
          {
            path: 'review',
            name: 'SupplierReview',
            component: () => import('@/views/suppliers/review.vue'),
            meta: { title: '供应商审核' }
          },
          {
            path: 'status',
            name: 'SupplierStatus',
            component: () => import('@/views/suppliers/status.vue'),
            meta: { title: '状态控制' }
          },
          {
            path: 'admins',
            name: 'SupplierAdmins',
            component: () => import('@/views/suppliers/admins.vue'),
            meta: { title: '管理员管理' }
          }
        ]
      },
      {
        path: 'customers',
        name: 'Customers',
        redirect: '/customers/list',
        meta: { title: '客户管理', icon: 'UserFilled' },
        children: [
          {
            path: 'list',
            name: 'CustomerList',
            component: () => import('@/views/customers/list.vue'),
            meta: { title: '客户列表' }
          },
          {
            path: 'review',
            name: 'CustomerReview',
            component: () => import('@/views/customers/review.vue'),
            meta: { title: '客户审核' }
          },
          {
            path: 'status',
            name: 'CustomerStatus',
            component: () => import('@/views/customers/status.vue'),
            meta: { title: '状态控制' }
          },
          {
            path: 'orders',
            name: 'CustomerOrders',
            component: () => import('@/views/customers/orders.vue'),
            meta: { title: '客户订单' }
          }
        ]
      },
      {
        path: 'services',
        name: 'Services',
        redirect: '/services/categories',
        meta: { title: '服务管理', icon: 'Setting' },
        children: [
          {
            path: 'categories',
            name: 'ServiceCategories',
            component: () => import('@/views/services/categories.vue'),
            meta: { title: '维修品类' }
          },
          {
            path: 'flow',
            name: 'ServiceFlow',
            component: () => import('@/views/services/flow.vue'),
            meta: { title: '服务流程' }
          }
        ]
      },
      {
        path: 'customer-service',
        name: 'CustomerService',
        redirect: '/customer-service/chat',
        meta: { title: '客服功能', icon: 'ChatDotRound' },
        children: [
          {
            path: 'chat',
            name: 'CustomerServiceChat',
            component: () => import('@/views/customer-service/chat.vue'),
            meta: { title: '在线客服' }
          },
          {
            path: 'tickets',
            name: 'CustomerServiceTickets',
            component: () => import('@/views/customer-service/tickets.vue'),
            meta: { title: '工单管理' }
          }
        ]
      },
      {
        path: 'statistics',
        name: 'Statistics',
        redirect: '/statistics/overview',
        meta: { title: '数据汇总', icon: 'TrendCharts' },
        children: [
          {
            path: 'overview',
            name: 'StatisticsOverview',
            component: () => import('@/views/statistics/overview.vue'),
            meta: { title: '数据概览' }
          },
          {
            path: 'orders',
            name: 'OrderStatistics',
            component: () => import('@/views/statistics/orders.vue'),
            meta: { title: '订单统计' }
          },
          {
            path: 'revenue',
            name: 'RevenueStatistics',
            component: () => import('@/views/statistics/revenue.vue'),
            meta: { title: '成交金额' }
          },
          {
            path: 'engineers',
            name: 'EngineerStatistics',
            component: () => import('@/views/statistics/engineers.vue'),
            meta: { title: '工程师活跃度' }
          },
          {
            path: 'satisfaction',
            name: 'Satisfaction',
            component: () => import('@/views/statistics/satisfaction.vue'),
            meta: { title: '客户满意度' }
          },
          {
            path: 'region',
            name: 'RegionStatistics',
            component: () => import('@/views/statistics/region.vue'),
            meta: { title: '区域分布' }
          },
          {
            path: 'service-type',
            name: 'ServiceTypeStatistics',
            component: () => import('@/views/statistics/service-type.vue'),
            meta: { title: '服务类型占比' }
          }
        ]
      },
      {
        path: 'system',
        name: 'System',
        redirect: '/system/users',
        meta: { title: '权限管理', icon: 'Lock' },
        children: [
          {
            path: 'users',
            name: 'SystemUsers',
            component: () => import('@/views/system/users.vue'),
            meta: { title: '人员管理' }
          },
          {
            path: 'roles',
            name: 'SystemRoles',
            component: () => import('@/views/system/roles.vue'),
            meta: { title: '角色管理' }
          },
          {
            path: 'permissions',
            name: 'SystemPermissions',
            component: () => import('@/views/system/permissions.vue'),
            meta: { title: '权限设置' }
          },
          {
            path: 'logs',
            name: 'SystemLogs',
            component: () => import('@/views/system/logs.vue'),
            meta: { title: '操作日志' }
          }
        ]
      },
      {
        path: 'platform',
        name: 'Platform',
        redirect: '/platform/messages',
        meta: { title: '系统管理', icon: 'Tools' },
        children: [
          {
            path: 'messages',
            name: 'PlatformMessages',
            component: () => import('@/views/platform/messages.vue'),
            meta: { title: '系统消息' }
          },
          {
            path: 'announcements',
            name: 'PlatformAnnouncements',
            component: () => import('@/views/platform/announcements.vue'),
            meta: { title: '平台公告' }
          },
          {
            path: 'help-center',
            name: 'PlatformHelpCenter',
            component: () => import('@/views/platform/help-center.vue'),
            meta: { title: '帮助中心' }
          },
          {
            path: 'settings',
            name: 'PlatformSettings',
            component: () => import('@/views/platform/settings.vue'),
            meta: { title: '系统配置' }
          }
        ]
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/error/404.vue'),
    meta: { title: '404', requiresAuth: false }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  NProgress.start()
  
  const userStore = useUserStore()
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth !== false)
  
  // 设置页面标题
  document.title = to.meta.title ? `${to.meta.title} - 工程师维修管理系统` : '工程师维修管理系统'
  
  if (requiresAuth && !userStore.isLoggedIn) {
    next('/login')
  } else if (to.path === '/login' && userStore.isLoggedIn) {
    next('/')
  } else {
    next()
  }
})

router.afterEach(() => {
  NProgress.done()
})

export default router

