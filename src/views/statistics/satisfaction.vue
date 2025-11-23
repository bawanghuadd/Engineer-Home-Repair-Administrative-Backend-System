<template>
  <div class="satisfaction">
    <PageHeader title="服务满意度" description="查看客户满意度统计" />
    
    <!-- 统计卡片 -->
    <el-row :gutter="20" class="mb-20">
      <el-col :xs="24" :sm="12" :lg="6">
        <div class="stat-card flex">
          <div class="stat-icon" style="background-color: #ecf5ff; color: #409eff;">
            <el-icon><Star /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-title">平均评分</div>
            <div class="stat-value">{{ stats.avgRating }}</div>
          </div>
        </div>
      </el-col>
      
      <el-col :xs="24" :sm="12" :lg="6">
        <div class="stat-card flex">
          <div class="stat-icon" style="background-color: #f0f9ff; color: #67c23a;">
            <el-icon><CircleCheck /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-title">好评率</div>
            <div class="stat-value">{{ stats.goodRate }}%</div>
          </div>
        </div>
      </el-col>
      
      <el-col :xs="24" :sm="12" :lg="6">
        <div class="stat-card flex">
          <div class="stat-icon" style="background-color: #fef0f0; color: #f56c6c;">
            <el-icon><Warning /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-title">差评数</div>
            <div class="stat-value">{{ stats.badCount }}</div>
          </div>
        </div>
      </el-col>
      
      <el-col :xs="24" :sm="12" :lg="6">
        <div class="stat-card flex">
          <div class="stat-icon" style="background-color: #fdf6ec; color: #e6a23c;">
            <el-icon><ChatDotRound /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-title">评价总数</div>
            <div class="stat-value">{{ stats.totalCount }}</div>
          </div>
        </div>
      </el-col>
    </el-row>
    
    <!-- 图表 -->
    <el-row :gutter="20">
      <el-col :xs="24" :lg="12">
        <el-card shadow="never" class="mb-20">
          <template #header>
            <div class="card-header">
              <span class="title">评分分布</span>
            </div>
          </template>
          <div ref="ratingChartRef" style="height: 400px;"></div>
        </el-card>
      </el-col>
      
      <el-col :xs="24" :lg="12">
        <el-card shadow="never" class="mb-20">
          <template #header>
            <div class="card-header">
              <span class="title">满意度趋势</span>
            </div>
          </template>
          <div ref="trendChartRef" style="height: 400px;"></div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'
import PageHeader from '@/components/PageHeader.vue'

const stats = ref({
  avgRating: 4.6,
  goodRate: 92,
  badCount: 23,
  totalCount: 1089
})

const ratingChartRef = ref(null)
const trendChartRef = ref(null)

const initRatingChart = () => {
  if (!ratingChartRef.value) return
  
  const chart = echarts.init(ratingChartRef.value)
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    xAxis: {
      type: 'category',
      data: ['5星', '4星', '3星', '2星', '1星']
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '评价数量',
        type: 'bar',
        data: [756, 245, 65, 18, 5],
        itemStyle: {
          color: (params) => {
            const colors = ['#67c23a', '#95d475', '#e6a23c', '#f56c6c', '#f56c6c']
            return colors[params.dataIndex]
          }
        },
        label: {
          show: true,
          position: 'top'
        }
      }
    ]
  }
  
  chart.setOption(option)
  window.addEventListener('resize', () => chart.resize())
}

const initTrendChart = () => {
  if (!trendChartRef.value) return
  
  const chart = echarts.init(trendChartRef.value)
  const option = {
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
    },
    yAxis: {
      type: 'value',
      min: 4.0,
      max: 5.0
    },
    series: [
      {
        name: '平均评分',
        type: 'line',
        data: [4.5, 4.6, 4.4, 4.7, 4.5, 4.8, 4.7, 4.6, 4.6, 4.7, 4.8, 4.6],
        smooth: true,
        itemStyle: { color: '#409eff' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(64, 158, 255, 0.3)' },
            { offset: 1, color: 'rgba(64, 158, 255, 0.05)' }
          ])
        }
      }
    ]
  }
  
  chart.setOption(option)
  window.addEventListener('resize', () => chart.resize())
}

onMounted(() => {
  initRatingChart()
  initTrendChart()
})
</script>

