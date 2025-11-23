<template>
  <div class="dashboard">
    <PageHeader title="数据概览" description="欢迎使用工程师维修管理系统" />
    
    <!-- 统计卡片 -->
    <el-row :gutter="20" class="mb-20">
      <el-col :xs="24" :sm="12" :lg="6">
        <div class="stat-card flex">
          <div class="stat-icon" style="background-color: #ecf5ff; color: #409eff;">
            <el-icon><Document /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-title">今日订单</div>
            <div class="stat-value">{{ stats.todayOrders }}</div>
          </div>
        </div>
      </el-col>
      
      <el-col :xs="24" :sm="12" :lg="6">
        <div class="stat-card flex">
          <div class="stat-icon" style="background-color: #f0f9ff; color: #67c23a;">
            <el-icon><Money /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-title">今日营收</div>
            <div class="stat-value">¥{{ stats.todayRevenue }}</div>
          </div>
        </div>
      </el-col>
      
      <el-col :xs="24" :sm="12" :lg="6">
        <div class="stat-card flex">
          <div class="stat-icon" style="background-color: #fef0f0; color: #f56c6c;">
            <el-icon><User /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-title">在线工程师</div>
            <div class="stat-value">{{ stats.onlineEngineers }}</div>
          </div>
        </div>
      </el-col>
      
      <el-col :xs="24" :sm="12" :lg="6">
        <div class="stat-card flex">
          <div class="stat-icon" style="background-color: #fdf6ec; color: #e6a23c;">
            <el-icon><UserFilled /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-title">新增客户</div>
            <div class="stat-value">{{ stats.newCustomers }}</div>
          </div>
        </div>
      </el-col>
    </el-row>
    
    <!-- 图表 -->
    <el-row :gutter="20" class="mb-20">
      <el-col :xs="24" :lg="16">
        <el-card shadow="never">
          <template #header>
            <div class="card-header">
              <span class="title">订单趋势</span>
              <el-radio-group v-model="orderTrendType" size="small">
                <el-radio-button label="week">近7天</el-radio-button>
                <el-radio-button label="month">近30天</el-radio-button>
              </el-radio-group>
            </div>
          </template>
          <div ref="orderTrendChartRef" style="height: 350px;"></div>
        </el-card>
      </el-col>
      
      <el-col :xs="24" :lg="8">
        <el-card shadow="never">
          <template #header>
            <div class="card-header">
              <span class="title">服务分类占比</span>
            </div>
          </template>
          <div ref="servicePieChartRef" style="height: 350px;"></div>
        </el-card>
      </el-col>
    </el-row>
    
    <!-- 工程师排行 -->
    <el-row :gutter="20">
      <el-col :xs="24" :lg="12">
        <el-card shadow="never">
          <template #header>
            <div class="card-header">
              <span class="title">工程师绩效排行</span>
              <el-link type="primary" :underline="false" @click="$router.push('/engineers/performance')">
                查看更多 <el-icon><ArrowRight /></el-icon>
              </el-link>
            </div>
          </template>
          <el-table :data="engineerRanking" style="width: 100%">
            <el-table-column type="index" label="排名" width="60" />
            <el-table-column prop="name" label="工程师" />
            <el-table-column prop="orders" label="完成订单" align="center" />
            <el-table-column prop="revenue" label="营收金额" align="center">
              <template #default="{ row }">
                {{ formatMoney(row.revenue) }}
              </template>
            </el-table-column>
            <el-table-column prop="rating" label="评分" align="center">
              <template #default="{ row }">
                <el-rate v-model="row.rating" disabled show-score />
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
      
      <el-col :xs="24" :lg="12">
        <el-card shadow="never">
          <template #header>
            <div class="card-header">
              <span class="title">待处理事项</span>
            </div>
          </template>
          <el-table :data="pendingTasks" style="width: 100%">
            <el-table-column prop="type" label="类型" width="120">
              <template #default="{ row }">
                <el-tag :type="getTaskTypeColor(row.type)">{{ row.type }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="content" label="内容" />
            <el-table-column prop="count" label="数量" align="center" width="80" />
            <el-table-column label="操作" align="center" width="100">
              <template #default="{ row }">
                <el-button type="primary" link @click="handleTask(row)">
                  处理
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import * as echarts from 'echarts'
import { formatMoney } from '@/utils'
import PageHeader from '@/components/PageHeader.vue'

const router = useRouter()

const stats = ref({
  todayOrders: 156,
  todayRevenue: 28650,
  onlineEngineers: 48,
  newCustomers: 23
})

const orderTrendType = ref('week')
const orderTrendChartRef = ref(null)
const servicePieChartRef = ref(null)

const engineerRanking = ref([
  { name: '张工', orders: 45, revenue: 12500, rating: 4.8 },
  { name: '李工', orders: 38, revenue: 10200, rating: 4.6 },
  { name: '王工', orders: 32, revenue: 8900, rating: 4.5 },
  { name: '刘工', orders: 28, revenue: 7600, rating: 4.3 },
  { name: '陈工', orders: 25, revenue: 6800, rating: 4.2 }
])

const pendingTasks = ref([
  { type: '待接单', content: '新订单待分配工程师', count: 12, route: '/orders/list' },
  { type: '资质审核', content: '工程师资质待审核', count: 5, route: '/engineers/review' },
  { type: '投诉处理', content: '客户投诉待处理', count: 3, route: '/customers/complaints' },
  { type: '退款申请', content: '订单退款待审批', count: 2, route: '/orders/list' }
])

let orderTrendChart = null
let servicePieChart = null

const getTaskTypeColor = (type) => {
  const colorMap = {
    '待接单': 'warning',
    '资质审核': 'primary',
    '投诉处理': 'danger',
    '退款申请': 'info'
  }
  return colorMap[type] || ''
}

const handleTask = (task) => {
  router.push(task.route)
}

const initOrderTrendChart = () => {
  if (!orderTrendChartRef.value) return
  
  orderTrendChart = echarts.init(orderTrendChartRef.value)
  updateOrderTrendChart()
}

const updateOrderTrendChart = () => {
  const isWeek = orderTrendType.value === 'week'
  const dates = isWeek
    ? ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
    : Array.from({ length: 30 }, (_, i) => `${i + 1}日`)
  
  const orderData = isWeek
    ? [120, 132, 101, 134, 90, 230, 210]
    : Array.from({ length: 30 }, () => Math.floor(Math.random() * 200) + 50)
  
  const revenueData = isWeek
    ? [28000, 31000, 24000, 32000, 21000, 54000, 49000]
    : Array.from({ length: 30 }, () => Math.floor(Math.random() * 50000) + 10000)
  
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'cross'
      }
    },
    legend: {
      data: ['订单量', '营收金额']
    },
    xAxis: {
      type: 'category',
      data: dates
    },
    yAxis: [
      {
        type: 'value',
        name: '订单量',
        position: 'left'
      },
      {
        type: 'value',
        name: '营收金额',
        position: 'right'
      }
    ],
    series: [
      {
        name: '订单量',
        type: 'bar',
        data: orderData,
        itemStyle: {
          color: '#409eff'
        }
      },
      {
        name: '营收金额',
        type: 'line',
        yAxisIndex: 1,
        data: revenueData,
        itemStyle: {
          color: '#67c23a'
        }
      }
    ]
  }
  
  orderTrendChart.setOption(option)
}

const initServicePieChart = () => {
  if (!servicePieChartRef.value) return
  
  servicePieChart = echarts.init(servicePieChartRef.value)
  
  const option = {
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b}: {c} ({d}%)'
    },
    legend: {
      orient: 'vertical',
      left: 'left'
    },
    series: [
      {
        name: '服务分类',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: false,
          position: 'center'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 20,
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: false
        },
        data: [
          { value: 335, name: '家电维修' },
          { value: 310, name: '水电维修' },
          { value: 234, name: '家具维修' },
          { value: 135, name: '门窗维修' },
          { value: 120, name: '其他' }
        ]
      }
    ]
  }
  
  servicePieChart.setOption(option)
}

watch(orderTrendType, () => {
  updateOrderTrendChart()
})

onMounted(() => {
  initOrderTrendChart()
  initServicePieChart()
  
  // 监听窗口大小变化
  window.addEventListener('resize', () => {
    orderTrendChart?.resize()
    servicePieChart?.resize()
  })
})
</script>

<style scoped lang="scss">
.dashboard {
  .stat-card {
    margin-bottom: 20px;
  }
  
  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
}
</style>

