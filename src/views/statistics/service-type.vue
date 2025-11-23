<template>
  <div class="service-type-statistics">
    <PageHeader title="服务类型占比" description="查看四种服务类型的占比" />
    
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
    title: { text: '服务类型占比' },
    tooltip: { trigger: 'item', formatter: '{a} <br/>{b}: {c} ({d}%)' },
    series: [{
      name: '服务类型',
      type: 'pie',
      radius: ['40%', '70%'],
      data: [
        { value: 335, name: '家电维修' },
        { value: 310, name: '水电维修' },
        { value: 234, name: '家具维修' },
        { value: 135, name: '门窗维修' }
      ]
    }]
  }
  chart.setOption(option)
}

onMounted(() => {
  initChart()
})
</script>

