<template>
  <div class="statistics-overview">
    <PageHeader title="数据概览" description="查看平台整体数据" />
    
    <!-- 统计卡片 -->
    <el-row :gutter="20" class="mb-20">
      <el-col :xs="24" :sm="12" :lg="6" v-for="stat in stats" :key="stat.title">
        <div class="stat-card flex">
          <div class="stat-icon" :style="{ backgroundColor: stat.bgColor, color: stat.color }">
            <el-icon><component :is="stat.icon" /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-title">{{ stat.title }}</div>
            <div class="stat-value">{{ stat.value }}</div>
          </div>
        </div>
      </el-col>
    </el-row>
    
    <!-- 图表 -->
    <el-row :gutter="20">
      <el-col :span="24">
        <el-card shadow="never">
          <template #header>
            <span class="title">平台数据趋势</span>
          </template>
          <div ref="chartRef" style="height: 400px;"></div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'
import PageHeader from '@/components/PageHeader.vue'

const chartRef = ref(null)

const stats = ref([
  { title: '总订单数', value: '1,256', icon: 'Document', bgColor: '#ecf5ff', color: '#409eff' },
  { title: '总营收', value: '¥358,600', icon: 'Money', bgColor: '#f0f9ff', color: '#67c23a' },
  { title: '工程师数', value: '156', icon: 'User', bgColor: '#fef0f0', color: '#f56c6c' },
  { title: '客户数', value: '2,345', icon: 'UserFilled', bgColor: '#fdf6ec', color: '#e6a23c' }
])

const initChart = () => {
  if (!chartRef.value) return
  
  const chart = echarts.init(chartRef.value)
  const option = {
    tooltip: { trigger: 'axis' },
    legend: { data: ['订单量', '营收'] },
    xAxis: { type: 'category', data: ['1月', '2月', '3月', '4月', '5月', '6月'] },
    yAxis: [{ type: 'value', name: '订单量' }, { type: 'value', name: '营收(万元)' }],
    series: [
      { name: '订单量', type: 'bar', data: [120, 132, 101, 134, 90, 230] },
      { name: '营收', type: 'line', yAxisIndex: 1, data: [2.8, 3.1, 2.4, 3.2, 2.1, 5.4] }
    ]
  }
  chart.setOption(option)
}

onMounted(() => {
  initChart()
})
</script>

