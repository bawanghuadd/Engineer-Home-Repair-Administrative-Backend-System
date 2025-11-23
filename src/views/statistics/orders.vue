<template>
  <div class="order-statistics">
    <PageHeader title="订单统计" description="查看订单数据统计分析" />
    
    <!-- 筛选条件 -->
    <SearchForm :form-data="searchForm" @search="handleSearch" @reset="handleReset">
      <el-form-item label="时间范围">
        <el-date-picker
          v-model="searchForm.dateRange"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="YYYY-MM-DD"
        />
      </el-form-item>
    </SearchForm>
    
    <!-- 统计卡片 -->
    <el-row :gutter="20" class="mb-20">
      <el-col :xs="24" :sm="12" :lg="6">
        <div class="stat-card flex">
          <div class="stat-icon" style="background-color: #ecf5ff; color: #409eff;">
            <el-icon><Document /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-title">总订单数</div>
            <div class="stat-value">{{ stats.totalOrders }}</div>
          </div>
        </div>
      </el-col>
      
      <el-col :xs="24" :sm="12" :lg="6">
        <div class="stat-card flex">
          <div class="stat-icon" style="background-color: #f0f9ff; color: #67c23a;">
            <el-icon><Check /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-title">已完成</div>
            <div class="stat-value">{{ stats.completedOrders }}</div>
          </div>
        </div>
      </el-col>
      
      <el-col :xs="24" :sm="12" :lg="6">
        <div class="stat-card flex">
          <div class="stat-icon" style="background-color: #fef0f0; color: #f56c6c;">
            <el-icon><Close /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-title">已取消</div>
            <div class="stat-value">{{ stats.cancelledOrders }}</div>
          </div>
        </div>
      </el-col>
      
      <el-col :xs="24" :sm="12" :lg="6">
        <div class="stat-card flex">
          <div class="stat-icon" style="background-color: #fdf6ec; color: #e6a23c;">
            <el-icon><Clock /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-title">进行中</div>
            <div class="stat-value">{{ stats.processingOrders }}</div>
          </div>
        </div>
      </el-col>
    </el-row>
    
    <!-- 图表 -->
    <el-row :gutter="20">
      <el-col :xs="24" :lg="16">
        <el-card shadow="never" class="mb-20">
          <template #header>
            <div class="card-header">
              <span class="title">订单趋势</span>
            </div>
          </template>
          <div ref="trendChartRef" style="height: 400px;"></div>
        </el-card>
      </el-col>
      
      <el-col :xs="24" :lg="8">
        <el-card shadow="never" class="mb-20">
          <template #header>
            <div class="card-header">
              <span class="title">订单状态分布</span>
            </div>
          </template>
          <div ref="statusChartRef" style="height: 400px;"></div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import * as echarts from 'echarts'
import PageHeader from '@/components/PageHeader.vue'
import SearchForm from '@/components/SearchForm.vue'

const searchForm = reactive({
  dateRange: []
})

const stats = ref({
  totalOrders: 1256,
  completedOrders: 1089,
  cancelledOrders: 87,
  processingOrders: 80
})

const trendChartRef = ref(null)
const statusChartRef = ref(null)

const handleSearch = () => {
  console.log('搜索', searchForm)
}

const handleReset = () => {
  searchForm.dateRange = []
  handleSearch()
}

const initTrendChart = () => {
  if (!trendChartRef.value) return
  
  const chart = echarts.init(trendChartRef.value)
  const option = {
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['订单量', '完成量']
    },
    xAxis: {
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '订单量',
        type: 'line',
        data: [120, 132, 101, 134, 90, 230, 210, 182, 191, 234, 290, 330],
        smooth: true,
        itemStyle: { color: '#409eff' }
      },
      {
        name: '完成量',
        type: 'line',
        data: [110, 125, 95, 128, 85, 220, 200, 175, 185, 225, 280, 315],
        smooth: true,
        itemStyle: { color: '#67c23a' }
      }
    ]
  }
  
  chart.setOption(option)
  window.addEventListener('resize', () => chart.resize())
}

const initStatusChart = () => {
  if (!statusChartRef.value) return
  
  const chart = echarts.init(statusChartRef.value)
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
        name: '订单状态',
        type: 'pie',
        radius: '60%',
        data: [
          { value: 1089, name: '已完成', itemStyle: { color: '#67c23a' } },
          { value: 80, name: '进行中', itemStyle: { color: '#409eff' } },
          { value: 87, name: '已取消', itemStyle: { color: '#f56c6c' } }
        ],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        }
      }
    ]
  }
  
  chart.setOption(option)
  window.addEventListener('resize', () => chart.resize())
}

onMounted(() => {
  initTrendChart()
  initStatusChart()
})
</script>

