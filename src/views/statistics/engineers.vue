<template>
  <div class="engineer-statistics">
    <PageHeader title="工程师活跃度" description="查看工程师活跃度统计" />
    
    <el-card shadow="never">
      <div ref="chartRef" style="height: 400px;"></div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'
import PageHeader from '@/components/PageHeader.vue'

const chartRef = ref(null)

const initChart = () => {
  if (!chartRef.value) return
  
  const chart = echarts.init(chartRef.value)
  const option = {
    title: { text: '工程师上线人数(按时间分布)' },
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'] },
    yAxis: { type: 'value', name: '在线人数' },
    series: [{ name: '在线人数', type: 'line', data: [5, 8, 45, 68, 52, 35], smooth: true }]
  }
  chart.setOption(option)
}

onMounted(() => {
  initChart()
})
</script>

