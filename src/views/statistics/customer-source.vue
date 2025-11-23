<template>
  <div class="customer-source">
    <PageHeader title="客户来源" description="分析客户来源渠道" />
    
    <el-row :gutter="20">
      <el-col :xs="24" :lg="12">
        <el-card shadow="never" class="mb-20">
          <template #header>
            <div class="card-header">
              <span class="title">客户来源分布</span>
            </div>
          </template>
          <div ref="sourceChartRef" style="height: 400px;"></div>
        </el-card>
      </el-col>
      
      <el-col :xs="24" :lg="12">
        <el-card shadow="never" class="mb-20">
          <template #header>
            <div class="card-header">
              <span class="title">渠道转化率</span>
            </div>
          </template>
          <el-table :data="sourceData" style="width: 100%">
            <el-table-column prop="source" label="来源渠道" />
            <el-table-column prop="visitors" label="访问量" align="center" />
            <el-table-column prop="customers" label="客户数" align="center" />
            <el-table-column prop="conversionRate" label="转化率" align="center">
              <template #default="{ row }">
                <el-progress
                  :percentage="row.conversionRate"
                  :color="getProgressColor(row.conversionRate)"
                />
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'
import PageHeader from '@/components/PageHeader.vue'

const sourceChartRef = ref(null)

const sourceData = ref([
  { source: '微信公众号', visitors: 5200, customers: 1560, conversionRate: 30 },
  { source: '抖音', visitors: 4800, customers: 1200, conversionRate: 25 },
  { source: '百度搜索', visitors: 3600, customers: 900, conversionRate: 25 },
  { source: '朋友推荐', visitors: 2400, customers: 840, conversionRate: 35 },
  { source: '其他', visitors: 1800, customers: 360, conversionRate: 20 }
])

const getProgressColor = (percentage) => {
  if (percentage >= 30) return '#67c23a'
  if (percentage >= 20) return '#e6a23c'
  return '#f56c6c'
}

const initSourceChart = () => {
  if (!sourceChartRef.value) return
  
  const chart = echarts.init(sourceChartRef.value)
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
        name: '客户来源',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: true,
          formatter: '{b}: {d}%'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 20,
            fontWeight: 'bold'
          }
        },
        data: [
          { value: 1560, name: '微信公众号' },
          { value: 1200, name: '抖音' },
          { value: 900, name: '百度搜索' },
          { value: 840, name: '朋友推荐' },
          { value: 360, name: '其他' }
        ]
      }
    ]
  }
  
  chart.setOption(option)
  window.addEventListener('resize', () => chart.resize())
}

onMounted(() => {
  initSourceChart()
})
</script>

