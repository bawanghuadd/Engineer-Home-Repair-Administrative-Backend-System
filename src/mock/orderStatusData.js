/**
 * 订单状态管理模块 - 模拟数据
 */

// 订单模拟数据
export const mockOrders = [
  {
    id: 1,
    orderNo: 'WX202311210001',
    customerName: '张三',
    customerPhone: '13800138000',
    serviceType: '家电维修',
    address: '北京市朝阳区建国路88号SOHO现代城A座1001',
    engineerName: '',
    amount: 280,
    status: 'pending_payment',
    createTime: '2023-11-21 10:30:00',
    description: '冰箱不制冷,需要检修'
  },
  {
    id: 2,
    orderNo: 'WX202311210002',
    customerName: '李四',
    customerPhone: '13800138001',
    serviceType: '水电维修',
    address: '北京市海淀区中关村大街1号海龙大厦2202',
    engineerName: '',
    amount: 350,
    status: 'pending',
    createTime: '2023-11-21 11:15:00',
    description: '卫生间水管漏水'
  },
  {
    id: 3,
    orderNo: 'WX202311210003',
    customerName: '王五',
    customerPhone: '13800138002',
    serviceType: '家具维修',
    address: '北京市东城区王府井大街138号新东安广场3楼',
    engineerName: '李工',
    amount: 180,
    status: 'pending_review',
    createTime: '2023-11-21 09:20:00',
    description: '办公椅损坏需要维修'
  },
  {
    id: 4,
    orderNo: 'WX202311210004',
    customerName: '赵六',
    customerPhone: '13800138003',
    serviceType: '门窗维修',
    address: '北京市西城区金融街19号富凯大厦1508',
    engineerName: '王工',
    amount: 420,
    status: 'processing',
    createTime: '2023-11-21 14:45:00',
    description: '窗户关不严,需要调整'
  },
  {
    id: 5,
    orderNo: 'WX202311210005',
    customerName: '孙七',
    customerPhone: '13800138004',
    serviceType: '家电维修',
    address: '北京市丰台区丽泽路18号院盈峰大厦901',
    engineerName: '张工',
    amount: 220,
    status: 'completed',
    createTime: '2023-11-21 15:30:00',
    description: '洗衣机不转动'
  },
  {
    id: 6,
    orderNo: 'WX202311210006',
    customerName: '周八',
    customerPhone: '13800138005',
    serviceType: '家电维修',
    address: '北京市朝阳区三里屯路11号太古里北区',
    engineerName: '',
    amount: 380,
    status: 'pending',
    createTime: '2023-11-21 16:20:00',
    description: '空调不制冷,需要加氟'
  },
  {
    id: 7,
    orderNo: 'WX202311210007',
    customerName: '吴九',
    customerPhone: '13800138006',
    serviceType: '水电维修',
    address: '北京市海淀区学院路30号北航科技园',
    engineerName: '李工',
    amount: 450,
    status: 'communicating',
    createTime: '2023-11-21 17:10:00',
    description: '电路跳闸,需要检查'
  },
  {
    id: 8,
    orderNo: 'WX202311210008',
    customerName: '郑十',
    customerPhone: '13800138007',
    serviceType: '家电维修',
    address: '北京市东城区东直门外大街48号东方银座C座',
    engineerName: '',
    amount: 320,
    status: 'pending_payment',
    createTime: '2023-11-21 18:05:00',
    description: '热水器不加热'
  }
]

// 工程师模拟数据
export const mockEngineers = [
  {
    id: 1,
    name: '张工',
    phone: '13800138001',
    currentOrders: 3,
    skills: ['家电维修', '电路维修', '空调维修'],
    reputation: 95,
    serviceArea: ['朝阳区', '东城区'],
    completedOrders: 156,
    rating: 4.8
  },
  {
    id: 2,
    name: '李工',
    phone: '13800138002',
    currentOrders: 5,
    skills: ['水电维修', '管道维修', '电路维修'],
    reputation: 92,
    serviceArea: ['海淀区', '西城区'],
    completedOrders: 203,
    rating: 4.7
  },
  {
    id: 3,
    name: '王工',
    phone: '13800138003',
    currentOrders: 2,
    skills: ['家具维修', '门窗维修', '木工'],
    reputation: 88,
    serviceArea: ['西城区', '丰台区'],
    completedOrders: 98,
    rating: 4.6
  },
  {
    id: 4,
    name: '刘工',
    phone: '13800138004',
    currentOrders: 4,
    skills: ['家电维修', '空调维修', '冰箱维修'],
    reputation: 90,
    serviceArea: ['朝阳区', '通州区'],
    completedOrders: 178,
    rating: 4.7
  },
  {
    id: 5,
    name: '陈工',
    phone: '13800138005',
    currentOrders: 1,
    skills: ['水电维修', '防水补漏', '管道疏通'],
    reputation: 93,
    serviceArea: ['海淀区', '昌平区'],
    completedOrders: 145,
    rating: 4.8
  },
  {
    id: 6,
    name: '杨工',
    phone: '13800138006',
    currentOrders: 3,
    skills: ['家电维修', '电路维修', '网络布线'],
    reputation: 87,
    serviceArea: ['东城区', '朝阳区'],
    completedOrders: 112,
    rating: 4.5
  }
]

// 接单池模拟数据
export const mockPoolEngineers = [
  {
    id: 1,
    name: '张工',
    phone: '13800138001',
    skills: ['家电维修', '电路维修', '空调维修'],
    reputation: 95,
    grabTime: '2023-11-21 11:18:00',
    distance: '2.3km',
    completedOrders: 156,
    rating: 4.8
  },
  {
    id: 4,
    name: '刘工',
    phone: '13800138004',
    skills: ['家电维修', '空调维修', '冰箱维修'],
    reputation: 90,
    grabTime: '2023-11-21 11:22:00',
    distance: '3.8km',
    completedOrders: 178,
    rating: 4.7
  },
  {
    id: 6,
    name: '杨工',
    phone: '13800138006',
    skills: ['家电维修', '电路维修', '网络布线'],
    reputation: 87,
    grabTime: '2023-11-21 11:28:00',
    distance: '5.1km',
    completedOrders: 112,
    rating: 4.5
  }
]

// 订单状态配置
export const orderStatusConfig = {
  pending_payment: {
    text: '待付款',
    type: 'warning',
    color: '#E6A23C',
    actions: ['editAmount', 'sendReminder']
  },
  paid: {
    text: '已付款',
    type: 'success',
    color: '#67C23A',
    actions: []
  },
  pending: {
    text: '待接单',
    type: 'warning',
    color: '#E6A23C',
    actions: ['assignEngineer', 'viewPool']
  },
  accepting: {
    text: '接单中',
    type: 'primary',
    color: '#409EFF',
    actions: ['viewDetail']
  },
  communicating: {
    text: '沟通中',
    type: 'primary',
    color: '#409EFF',
    actions: ['viewDetail', 'changeStatus']
  },
  processing: {
    text: '维修中',
    type: 'primary',
    color: '#409EFF',
    actions: ['viewDetail', 'changeStatus']
  },
  pending_review: {
    text: '待审核',
    type: 'warning',
    color: '#E6A23C',
    actions: ['approve', 'reject']
  },
  completed: {
    text: '已完成',
    type: 'success',
    color: '#67C23A',
    actions: ['viewDetail']
  },
  cancelled: {
    text: '已取消',
    type: 'info',
    color: '#909399',
    actions: ['viewDetail']
  },
  refunded: {
    text: '已退款',
    type: 'danger',
    color: '#F56C6C',
    actions: ['viewDetail']
  }
}

// 操作日志模拟数据
export const mockOperationLogs = [
  {
    id: 1,
    orderId: 1,
    orderNo: 'WX202311210001',
    action: 'create',
    actionText: '创建订单',
    operator: '客户-张三',
    operatorType: 'customer',
    time: '2023-11-21 10:30:00',
    remark: '客户下单'
  },
  {
    id: 2,
    orderId: 2,
    orderNo: 'WX202311210002',
    action: 'payment',
    actionText: '完成付款',
    operator: '客户-李四',
    operatorType: 'customer',
    time: '2023-11-21 11:16:00',
    remark: '支付金额: ¥350.00'
  },
  {
    id: 3,
    orderId: 2,
    orderNo: 'WX202311210002',
    action: 'publish',
    actionText: '发布到接单池',
    operator: '系统',
    operatorType: 'system',
    time: '2023-11-21 11:16:30',
    remark: '自动发布'
  },
  {
    id: 4,
    orderId: 3,
    orderNo: 'WX202311210003',
    action: 'assign',
    actionText: '分配工程师',
    operator: '管理员-admin',
    operatorType: 'admin',
    time: '2023-11-21 09:25:00',
    remark: '分配给: 李工'
  },
  {
    id: 5,
    orderId: 3,
    orderNo: 'WX202311210003',
    action: 'accept',
    actionText: '工程师接单',
    operator: '工程师-李工',
    operatorType: 'engineer',
    time: '2023-11-21 09:30:00',
    remark: '已接单'
  },
  {
    id: 6,
    orderId: 3,
    orderNo: 'WX202311210003',
    action: 'submit',
    actionText: '提交审核',
    operator: '工程师-李工',
    operatorType: 'engineer',
    time: '2023-11-21 14:20:00',
    remark: '维修完成,等待审核'
  }
]

// 统计数据
export const mockStatistics = {
  total: 1250,
  pending_payment: 85,
  paid: 12,
  pending: 45,
  accepting: 8,
  communicating: 15,
  processing: 120,
  pending_review: 32,
  completed: 890,
  cancelled: 28,
  refunded: 15
}

export default {
  mockOrders,
  mockEngineers,
  mockPoolEngineers,
  orderStatusConfig,
  mockOperationLogs,
  mockStatistics
}

