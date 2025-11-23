<template>
  <div class="customer-orders">
    <PageHeader title="客户订单统计" description="查看客户的订单历史和统计" />
    
    <el-card shadow="never">
      <el-table v-loading="loading" :data="customerList" style="width: 100%">
        <el-table-column prop="name" label="客户姓名" width="120" />
        <el-table-column prop="phone" label="联系电话" width="130" />
        <el-table-column prop="orderCount" label="订单总数" width="100" align="center" />
        <el-table-column prop="totalAmount" label="消费总额" width="120" align="right">
          <template #default="{ row }">
            {{ formatMoney(row.totalAmount) }}
          </template>
        </el-table-column>
        <el-table-column prop="avgAmount" label="平均客单价" width="120" align="right">
          <template #default="{ row }">
            {{ formatMoney(row.avgAmount) }}
          </template>
        </el-table-column>
        <el-table-column prop="lastOrderTime" label="最近下单" width="160">
          <template #default="{ row }">
            {{ formatDate(row.lastOrderTime) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="100">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleView(row)">查看详情</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { formatDate, formatMoney } from '@/utils'
import PageHeader from '@/components/PageHeader.vue'

const loading = ref(false)
const customerList = ref([])

const mockCustomers = [
  { id: 1, name: '张三', phone: '13800138000', orderCount: 15, totalAmount: 4200, avgAmount: 280, lastOrderTime: '2023-11-21 10:30:00' },
  { id: 2, name: '李四', phone: '13800138001', orderCount: 8, totalAmount: 2100, avgAmount: 262.5, lastOrderTime: '2023-11-20 14:20:00' }
]

const fetchCustomerList = async () => {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    customerList.value = mockCustomers
  } finally {
    loading.value = false
  }
}

const handleView = () => {
  // 查看详情逻辑
}

onMounted(() => {
  fetchCustomerList()
})
</script>

