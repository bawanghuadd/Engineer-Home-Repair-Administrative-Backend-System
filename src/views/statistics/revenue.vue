<template>
  <div class="revenue-statistics">
    <PageHeader title="营收统计" description="查看营收数据统计分析" />
    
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
            <el-icon><Money /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-title">总营收</div>
            <div class="stat-value">{{ formatMoney(stats.totalRevenue) }}</div>
          </div>
        </div>
      </el-col>
      
      <el-col :xs="24" :sm="12" :lg="6">
        <div class="stat-card flex">
          <div class="stat-icon" style="background-color: #f0f9ff; color: #67c23a;">
            <el-icon><TrendCharts /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-title">本月营收</div>
            <div class="stat-value">{{ formatMoney(stats.monthRevenue) }}</div>
          </div>
        </div>
      </el-col>
      
      <el-col :xs="24" :sm="12" :lg="6">
        <div class="stat-card flex">
          <div class="stat-icon" style="background-color: #fef0f0; color: #f56c6c;">
            <el-icon><Coin /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-title">平均客单价</div>
            <div class="stat-value">{{ formatMoney(stats.avgOrderAmount) }}</div>
          </div>
        </div>
      </el-col>
      
      <el-col :xs="24" :sm="12" :lg="6">
        <div class="stat-card flex">
          <div class="stat-icon" style="background-color: #fdf6ec; color: #e6a23c;">
            <el-icon><Wallet /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-title">退款金额</div>
            <div class="stat-value">{{ formatMoney(stats.refundAmount) }}</div>
          </div>
        </div>
      </el-col>
    </el-row>
    
    <!-- 图表 -->
    <el-row :gutter="20">
      <el-col :xs="24">
        <el-card shadow="never" class="mb-20">
          <template #header>
            <div class="card-header">
              <span class="title">营收趋势</span>
            </div>
          </template>
          <div ref="revenueChartRef" style="height: 400px;"></div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import * as echarts from 'echarts'
import { formatMoney } from '@/utils'
import PageHeader from '@/components/PageHeader.vue'
import SearchForm from '@/components/SearchForm.vue'

const searchForm = reactive({
  dateRange: []
})

const stats = ref({
  totalRevenue: 358600,
  monthRevenue: 42800,
  avgOrderAmount: 285,
  refundAmount: 8500
})

const revenueChartRef = ref(null)

const handleSearch = () => {
  console.log('搜索', searchForm)
}

const handleReset = () => {
  searchForm.dateRange = []
  handleSearch()
}

const initRevenueChart = () => {
  if (!revenueChartRef.value) return
  
  const chart = echarts.init(revenueChartRef.value)
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'cross'
      },
      formatter: (params) => {
        return params.map(item => {
          return `${item.seriesName}: ¥${item.value.toLocaleString()}`
        }).join('<br/>')
      }
    },
    legend: {
      data: ['营收金额', '退款金额']
    },
    xAxis: {
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        formatter: (value) => `¥${(value / 1000).toFixed(0)}k`
      }
    },
    series: [
      {
        name: '营收金额',
        type: 'bar',
        data: [28000, 31000, 24000, 32000, 21000, 54000, 49000, 42000, 38000, 45000, 52000, 42800],
        itemStyle: { color: '#409eff' }
      },
      {
        name: '退款金额',
        type: 'line',
        data: [800, 950, 700, 1200, 600, 1500, 1300, 1100, 900, 1000, 1200, 850],
        itemStyle: { color: '#f56c6c' }
      }
    ]
  }
  
  chart.setOption(option)
  window.addEventListener('resize', () => chart.resize())
}

onMounted(() => {
  initRevenueChart()
})
</script>

