<template>
  <div class="engineer-performance">
    <PageHeader title="绩效统计" description="查看工程师的绩效数据" />
    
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
      <el-form-item label="排序方式">
        <el-select v-model="searchForm.sortBy" placeholder="请选择排序方式">
          <el-option label="订单量" value="orders" />
          <el-option label="营收金额" value="revenue" />
          <el-option label="评分" value="rating" />
        </el-select>
      </el-form-item>
    </SearchForm>
    
    <!-- 绩效图表 -->
    <el-row :gutter="20" class="mb-20">
      <el-col :xs="24" :lg="12">
        <el-card shadow="never">
          <template #header>
            <div class="card-header">
              <span class="title">订单完成排行</span>
            </div>
          </template>
          <div ref="orderChartRef" style="height: 400px;"></div>
        </el-card>
      </el-col>
      
      <el-col :xs="24" :lg="12">
        <el-card shadow="never">
          <template #header>
            <div class="card-header">
              <span class="title">营收金额排行</span>
            </div>
          </template>
          <div ref="revenueChartRef" style="height: 400px;"></div>
        </el-card>
      </el-col>
    </el-row>
    
    <!-- 绩效表格 -->
    <el-card shadow="never">
      <el-table v-loading="loading" :data="performanceList" style="width: 100%">
        <el-table-column type="index" label="排名" width="60" />
        <el-table-column prop="name" label="工程师" width="100" />
        <el-table-column prop="phone" label="联系电话" width="130" />
        <el-table-column prop="totalOrders" label="完成订单" width="100" align="center" />
        <el-table-column prop="revenue" label="营收金额" width="120" align="right">
          <template #default="{ row }">
            {{ formatMoney(row.revenue) }}
          </template>
        </el-table-column>
        <el-table-column prop="rating" label="平均评分" width="150">
          <template #default="{ row }">
            <el-rate v-model="row.rating" disabled show-score />
          </template>
        </el-table-column>
        <el-table-column prop="complaintCount" label="投诉次数" width="100" align="center">
          <template #default="{ row }">
            <el-tag v-if="row.complaintCount > 0" type="danger">{{ row.complaintCount }}</el-tag>
            <span v-else>0</span>
          </template>
        </el-table-column>
        <el-table-column prop="avgResponseTime" label="平均响应时间" width="130" align="center">
          <template #default="{ row }">
            {{ row.avgResponseTime }}分钟
          </template>
        </el-table-column>
        <el-table-column prop="completionRate" label="完成率" width="100" align="center">
          <template #default="{ row }">
            <el-progress
              :percentage="row.completionRate"
              :color="getProgressColor(row.completionRate)"
            />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="100" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleViewDetail(row)">
              查看详情
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.size"
          :total="pagination.total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSearch"
          @current-change="handleSearch"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import * as echarts from 'echarts'
import { formatMoney } from '@/utils'
import PageHeader from '@/components/PageHeader.vue'
import SearchForm from '@/components/SearchForm.vue'

const loading = ref(false)
const performanceList = ref([])

const searchForm = reactive({
  dateRange: [],
  sortBy: 'orders'
})

const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

const orderChartRef = ref(null)
const revenueChartRef = ref(null)

// 模拟绩效数据
const mockPerformanceList = [
  {
    id: 1,
    name: '张工',
    phone: '13800138001',
    totalOrders: 156,
    revenue: 42500,
    rating: 4.8,
    complaintCount: 2,
    avgResponseTime: 15,
    completionRate: 95
  },
  {
    id: 2,
    name: '李工',
    phone: '13800138002',
    totalOrders: 142,
    revenue: 38200,
    rating: 4.6,
    complaintCount: 3,
    avgResponseTime: 18,
    completionRate: 92
  },
  {
    id: 3,
    name: '王工',
    phone: '13800138003',
    totalOrders: 98,
    revenue: 28900,
    rating: 4.5,
    complaintCount: 1,
    avgResponseTime: 12,
    completionRate: 96
  },
  {
    id: 4,
    name: '刘工',
    phone: '13800138004',
    totalOrders: 76,
    revenue: 21600,
    rating: 4.3,
    complaintCount: 5,
    avgResponseTime: 25,
    completionRate: 88
  },
  {
    id: 5,
    name: '陈工',
    phone: '13800138005',
    totalOrders: 65,
    revenue: 18800,
    rating: 4.2,
    complaintCount: 4,
    avgResponseTime: 20,
    completionRate: 90
  }
]

const getProgressColor = (percentage) => {
  if (percentage >= 90) return '#67c23a'
  if (percentage >= 80) return '#e6a23c'
  return '#f56c6c'
}

const fetchPerformanceList = async () => {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    performanceList.value = mockPerformanceList
    pagination.total = mockPerformanceList.length
  } catch (error) {
    ElMessage.error('获取绩效数据失败')
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  pagination.page = 1
  fetchPerformanceList()
}

const handleReset = () => {
  Object.assign(searchForm, {
    dateRange: [],
    sortBy: 'orders'
  })
  handleSearch()
}

const handleViewDetail = (row) => {
  ElMessage.info('查看详情功能开发中...')
}

const initOrderChart = () => {
  if (!orderChartRef.value) return
  
  const chart = echarts.init(orderChartRef.value)
  const data = mockPerformanceList.map(item => ({
    name: item.name,
    value: item.totalOrders
  })).sort((a, b) => b.value - a.value)
  
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'value'
    },
    yAxis: {
      type: 'category',
      data: data.map(item => item.name)
    },
    series: [
      {
        name: '订单量',
        type: 'bar',
        data: data.map(item => item.value),
        itemStyle: {
          color: '#409eff'
        },
        label: {
          show: true,
          position: 'right'
        }
      }
    ]
  }
  
  chart.setOption(option)
  
  window.addEventListener('resize', () => {
    chart.resize()
  })
}

const initRevenueChart = () => {
  if (!revenueChartRef.value) return
  
  const chart = echarts.init(revenueChartRef.value)
  const data = mockPerformanceList.map(item => ({
    name: item.name,
    value: item.revenue
  })).sort((a, b) => b.value - a.value)
  
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      },
      formatter: (params) => {
        return `${params[0].name}<br/>营收: ¥${params[0].value.toLocaleString()}`
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'value',
      axisLabel: {
        formatter: (value) => `¥${(value / 1000).toFixed(0)}k`
      }
    },
    yAxis: {
      type: 'category',
      data: data.map(item => item.name)
    },
    series: [
      {
        name: '营收金额',
        type: 'bar',
        data: data.map(item => item.value),
        itemStyle: {
          color: '#67c23a'
        },
        label: {
          show: true,
          position: 'right',
          formatter: (params) => `¥${(params.value / 1000).toFixed(1)}k`
        }
      }
    ]
  }
  
  chart.setOption(option)
  
  window.addEventListener('resize', () => {
    chart.resize()
  })
}

onMounted(() => {
  fetchPerformanceList()
  initOrderChart()
  initRevenueChart()
})
</script>

<style scoped lang="scss">
.engineer-performance {
  .pagination-container {
    display: flex;
    justify-content: flex-end;
    margin-top: 20px;
  }
}
</style>

