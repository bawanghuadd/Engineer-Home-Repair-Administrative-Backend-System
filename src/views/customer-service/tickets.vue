<template>
  <div class="customer-service-tickets">
    <PageHeader title="客服工单" description="管理客服工单" />
    
    <el-card shadow="never">
      <el-table v-loading="loading" :data="ticketList" style="width: 100%">
        <el-table-column prop="ticketNo" label="工单编号" width="150" />
        <el-table-column prop="customerName" label="客户" width="100" />
        <el-table-column prop="type" label="工单类型" width="120">
          <template #default="{ row }">
            <el-tag>{{ row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="title" label="标题" min-width="200" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">{{ getStatusText(row.status) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="160" />
        <el-table-column label="操作" width="100">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleView(row)">查看</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import PageHeader from '@/components/PageHeader.vue'

const loading = ref(false)
const ticketList = ref([])

const mockTickets = [
  { id: 1, ticketNo: 'TK202311210001', customerName: '张三', type: '咨询', title: '订单进度查询', status: 'open', createTime: '2023-11-21 10:30:00' },
  { id: 2, ticketNo: 'TK202311210002', customerName: '李四', type: '投诉', title: '服务质量问题', status: 'processing', createTime: '2023-11-21 11:20:00' }
]

const getStatusType = (status) => {
  const map = { open: 'warning', processing: 'primary', closed: 'info' }
  return map[status] || 'info'
}

const getStatusText = (status) => {
  const map = { open: '待处理', processing: '处理中', closed: '已关闭' }
  return map[status] || '未知'
}

const handleView = () => {
  // 查看详情
}

onMounted(async () => {
  loading.value = true
  await new Promise(resolve => setTimeout(resolve, 500))
  ticketList.value = mockTickets
  loading.value = false
})
</script>

