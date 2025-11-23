<template>
  <div class="region-statistics">
    <PageHeader title="区域分布" description="查看订单区域分布数据" />
    
    <el-card shadow="never">
      <div ref="chartRef" style="height: 500px;"></div>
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
    title: { text: '订单区域分布' },
    tooltip: { trigger: 'item' },
    series: [{
      name: '订单数',
      type: 'pie',
      radius: '60%',
      data: [
        { value: 335, name: '朝阳区' },
        { value: 310, name: '海淀区' },
        { value: 234, name: '东城区' },
        { value: 135, name: '西城区' },
        { value: 120, name: '丰台区' }
      ]
    }]
  }
  chart.setOption(option)
}

onMounted(() => {
  initChart()
})
</script>

