<template>
  <div class="system-logs">
    <PageHeader title="操作日志" description="查看系统操作日志" />
    
    <el-card shadow="never">
      <el-table v-loading="loading" :data="logList" style="width: 100%">
        <el-table-column prop="username" label="操作人" width="120" />
        <el-table-column prop="action" label="操作" width="150" />
        <el-table-column prop="module" label="模块" width="120" />
        <el-table-column prop="ip" label="IP地址" width="150" />
        <el-table-column prop="result" label="结果" width="100">
          <template #default="{ row }">
            <el-tag :type="row.result === 'success' ? 'success' : 'danger'">
              {{ row.result === 'success' ? '成功' : '失败' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="操作时间" width="160" />
        <el-table-column prop="remark" label="备注" min-width="200" show-overflow-tooltip />
      </el-table>
      
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.size"
          :total="pagination.total"
          layout="total, prev, pager, next"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import PageHeader from '@/components/PageHeader.vue'

const loading = ref(false)
const logList = ref([])
const pagination = reactive({ page: 1, size: 10, total: 0 })

const mockLogs = [
  { id: 1, username: 'admin', action: '登录系统', module: '系统管理', ip: '192.168.1.100', result: 'success', createTime: '2023-11-21 10:30:00', remark: '' },
  { id: 2, username: 'admin', action: '新增订单', module: '订单管理', ip: '192.168.1.100', result: 'success', createTime: '2023-11-21 10:35:00', remark: '订单号:WX202311210001' }
]

onMounted(async () => {
  loading.value = true
  await new Promise(resolve => setTimeout(resolve, 500))
  logList.value = mockLogs
  pagination.total = mockLogs.length
  loading.value = false
})
</script>

<style scoped lang="scss">
.pagination-container {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}
</style>

