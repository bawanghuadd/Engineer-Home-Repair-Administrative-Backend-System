<template>
  <div class="customer-status">
    <PageHeader title="客户状态控制" description="管理客户的正常/黑名单状态">
      <template #extra>
        <el-button type="primary" @click="handleExport">
          <el-icon><Download /></el-icon>
          导出数据
        </el-button>
      </template>
    </PageHeader>
    
    <!-- 多条件筛选 -->
    <SearchForm :form-data="searchForm" @search="handleSearch" @reset="handleReset">
      <el-form-item label="客户姓名">
        <el-input v-model="searchForm.name" placeholder="请输入客户姓名" clearable />
      </el-form-item>
      <el-form-item label="联系电话">
        <el-input v-model="searchForm.phone" placeholder="请输入联系电话" clearable />
      </el-form-item>
      <el-form-item label="客户标签">
        <el-select v-model="searchForm.tag" placeholder="请选择" clearable>
          <el-option label="新客" value="new" />
          <el-option label="老客" value="regular" />
          <el-option label="高价值" value="vip" />
        </el-select>
      </el-form-item>
      <el-form-item label="客户状态">
        <el-select v-model="searchForm.status" placeholder="请选择" clearable>
          <el-option label="正常" value="normal" />
          <el-option label="黑名单" value="blacklist" />
        </el-select>
      </el-form-item>
      <el-form-item label="创建时间">
        <el-date-picker
          v-model="searchForm.dateRange"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="YYYY-MM-DD"
        />
      </el-form-item>
    </SearchForm>
    
    <!-- 数据表格 -->
    <el-card shadow="never">
      <!-- 批量操作栏 -->
      <div v-if="selectedRows.length > 0" class="batch-actions mb-20">
        <el-alert
          :title="`已选择 ${selectedRows.length} 项`"
          type="info"
          :closable="false"
        >
          <template #default>
            <el-space>
              <el-button type="success" size="small" @click="handleBatchEnable">
                <el-icon><Check /></el-icon>
                批量设为正常
              </el-button>
              <el-button type="warning" size="small" @click="handleBatchDisable">
                <el-icon><Close /></el-icon>
                批量加入黑名单
              </el-button>
              <el-button type="info" size="small" @click="handleBatchExport">
                <el-icon><Download /></el-icon>
                导出选中
              </el-button>
            </el-space>
          </template>
        </el-alert>
      </div>
      
      <el-table
        v-loading="loading"
        :data="tableData"
        style="width: 100%"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55" />
        <el-table-column type="index" label="序号" width="60" />
        <el-table-column prop="name" label="客户姓名" width="120" />
        <el-table-column prop="phone" label="联系电话" width="130" />
        <el-table-column prop="tag" label="客户标签" width="100">
          <template #default="{ row }">
            <el-tag :type="row.tag === 'vip' ? 'danger' : 'primary'" size="small">
              {{ row.tag === 'new' ? '新客' : row.tag === 'regular' ? '老客' : '高价值' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="orderCount" label="订单数" width="90" align="center" />
        <el-table-column prop="status" label="当前状态" width="120">
          <template #default="{ row }">
            <el-tag :type="row.status === 'normal' ? 'success' : 'danger'">
              {{ row.status === 'normal' ? '正常' : '黑名单' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="lastStatusChangeTime" label="最后状态变更" width="160">
          <template #default="{ row }">
            {{ formatDate(row.lastStatusChangeTime) }}
          </template>
        </el-table-column>
        <el-table-column prop="lastStatusChangeBy" label="变更人" width="100" />
        <el-table-column label="操作" width="220" fixed="right">
          <template #default="{ row }">
            <el-button
              v-if="row.status === 'blacklist'"
              type="success"
              link
              @click="handleEnable(row)"
            >
              设为正常
            </el-button>
            <el-button
              v-if="row.status === 'normal'"
              type="warning"
              link
              @click="handleDisable(row)"
            >
              加入黑名单
            </el-button>
            <el-button type="primary" link @click="handleViewHistory(row)">
              状态记录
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
    
    <!-- 状态变更记录对话框 -->
    <el-dialog
      v-model="historyDialogVisible"
      title="状态变更记录"
      width="800px"
    >
      <el-table :data="statusHistory" style="width: 100%">
        <el-table-column type="index" label="序号" width="60" />
        <el-table-column prop="changeTime" label="变更时间" width="160" />
        <el-table-column prop="operator" label="操作人" width="100" />
        <el-table-column prop="fromStatus" label="原状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.fromStatus === 'normal' ? 'success' : 'danger'" size="small">
              {{ row.fromStatus === 'normal' ? '正常' : '黑名单' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="toStatus" label="新状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.toStatus === 'normal' ? 'success' : 'danger'" size="small">
              {{ row.toStatus === 'normal' ? '正常' : '黑名单' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="reason" label="变更原因" min-width="200" show-overflow-tooltip />
      </el-table>
    </el-dialog>
    
    <!-- 状态变更确认对话框 -->
    <el-dialog
      v-model="changeDialogVisible"
      :title="changeAction === 'enable' ? '设为正常确认' : '加入黑名单确认'"
      width="500px"
    >
      <el-form :model="changeForm" label-width="100px">
        <el-form-item label="客户">
          <el-input v-model="currentRow.name" disabled />
        </el-form-item>
        <el-form-item label="当前状态">
          <el-tag :type="currentRow.status === 'normal' ? 'success' : 'danger'">
            {{ currentRow.status === 'normal' ? '正常' : '黑名单' }}
          </el-tag>
        </el-form-item>
        <el-form-item label="变更原因" required>
          <el-input
            v-model="changeForm.reason"
            type="textarea"
            :rows="4"
            placeholder="请输入状态变更原因"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="changeDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmChange">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { formatDate } from '@/utils'
import PageHeader from '@/components/PageHeader.vue'
import SearchForm from '@/components/SearchForm.vue'

const loading = ref(false)
const tableData = ref([])
const selectedRows = ref([])

const searchForm = reactive({
  name: '',
  phone: '',
  tag: '',
  status: '',
  dateRange: []
})

const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

const historyDialogVisible = ref(false)
const statusHistory = ref([])

const changeDialogVisible = ref(false)
const changeAction = ref('')
const currentRow = ref({})
const changeForm = reactive({
  reason: ''
})

// 模拟数据
const mockData = [
  {
    id: 1,
    name: '张三',
    phone: '13800138000',
    tag: 'vip',
    orderCount: 15,
    status: 'normal',
    lastStatusChangeTime: '2023-11-20 10:30:00',
    lastStatusChangeBy: 'admin'
  },
  {
    id: 2,
    name: '李四',
    phone: '13800138001',
    tag: 'regular',
    orderCount: 8,
    status: 'blacklist',
    lastStatusChangeTime: '2023-11-19 15:20:00',
    lastStatusChangeBy: 'admin'
  },
  {
    id: 3,
    name: '王五',
    phone: '13800138002',
    tag: 'new',
    orderCount: 1,
    status: 'normal',
    lastStatusChangeTime: '2023-11-21 09:15:00',
    lastStatusChangeBy: 'system'
  }
]

const getReviewStatusType = (status) => {
  const map = { pending: 'warning', approved: 'success', rejected: 'danger' }
  return map[status] || 'info'
}

const getReviewStatusText = (status) => {
  const map = { pending: '待审核', approved: '已通过', rejected: '已拒绝' }
  return map[status] || '未知'
}

const fetchData = async () => {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    tableData.value = mockData
    pagination.total = mockData.length
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  pagination.page = 1
  fetchData()
}

const handleReset = () => {
  Object.assign(searchForm, {
    name: '',
    contact: '',
    phone: '',
    reviewStatus: '',
    status: '',
    dateRange: []
  })
  handleSearch()
}

const handleSelectionChange = (selection) => {
  selectedRows.value = selection
}

const handleEnable = (row) => {
  currentRow.value = row
  changeAction.value = 'enable'
  changeForm.reason = ''
  changeDialogVisible.value = true
}

const handleDisable = (row) => {
  currentRow.value = row
  changeAction.value = 'disable'
  changeForm.reason = ''
  changeDialogVisible.value = true
}

const handleConfirmChange = async () => {
  if (!changeForm.reason.trim()) {
    ElMessage.warning('请输入变更原因')
    return
  }
  
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    currentRow.value.status = changeAction.value === 'enable' ? 'normal' : 'blacklist'
    currentRow.value.lastStatusChangeTime = new Date().toLocaleString()
    currentRow.value.lastStatusChangeBy = 'admin'
    
    ElMessage.success(`${changeAction.value === 'enable' ? '设为正常' : '加入黑名单'}成功`)
    changeDialogVisible.value = false
    fetchData()
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

const handleBatchEnable = async () => {
  const validRows = selectedRows.value.filter(r => r.status === 'blacklist')
  
  if (validRows.length === 0) {
    ElMessage.warning('没有可设为正常的客户(需当前为黑名单状态)')
    return
  }
  
  try {
    const result = await ElMessageBox.prompt(
      `确定要批量设为正常 ${validRows.length} 个客户吗? 请输入原因:`,
      '批量操作确认',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputPattern: /.+/,
        inputErrorMessage: '请输入变更原因'
      }
    )
    
    await new Promise(resolve => setTimeout(resolve, 500))
    validRows.forEach(r => {
      r.status = 'normal'
      r.lastStatusChangeTime = new Date().toLocaleString()
      r.lastStatusChangeBy = 'admin'
    })
    
    ElMessage.success(`成功设为正常 ${validRows.length} 个客户`)
    selectedRows.value = []
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('批量操作失败')
    }
  }
}

const handleBatchDisable = async () => {
  const validRows = selectedRows.value.filter(r => r.status === 'normal')
  
  if (validRows.length === 0) {
    ElMessage.warning('没有可加入黑名单的客户(需当前为正常状态)')
    return
  }
  
  try {
    const result = await ElMessageBox.prompt(
      `确定要批量加入黑名单 ${validRows.length} 个客户吗? 请输入原因:`,
      '批量操作确认',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputPattern: /.+/,
        inputErrorMessage: '请输入变更原因'
      }
    )
    
    await new Promise(resolve => setTimeout(resolve, 500))
    validRows.forEach(r => {
      r.status = 'blacklist'
      r.lastStatusChangeTime = new Date().toLocaleString()
      r.lastStatusChangeBy = 'admin'
    })
    
    ElMessage.success(`成功加入黑名单 ${validRows.length} 个客户`)
    selectedRows.value = []
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('批量操作失败')
    }
  }
}

const handleViewHistory = (row) => {
  // 模拟状态变更记录
  statusHistory.value = [
    {
      changeTime: '2023-11-20 10:30:00',
      operator: 'admin',
      fromStatus: 'blacklist',
      toStatus: 'normal',
      reason: '投诉已处理,恢复正常'
    },
    {
      changeTime: '2023-11-19 15:20:00',
      operator: 'admin',
      fromStatus: 'normal',
      toStatus: 'blacklist',
      reason: '恶意投诉'
    },
    {
      changeTime: '2023-11-15 09:00:00',
      operator: 'system',
      fromStatus: 'blacklist',
      toStatus: 'normal',
      reason: '注册审核通过'
    }
  ]
  historyDialogVisible.value = true
}

const handleExport = () => {
  ElMessage.success('导出功能开发中...')
}

const handleBatchExport = () => {
  ElMessage.success(`导出选中的 ${selectedRows.value.length} 条数据...`)
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped lang="scss">
.customer-status {
  .batch-actions {
    :deep(.el-alert__content) {
      display: flex;
      align-items: center;
      gap: 10px;
    }
  }
  
  .pagination-container {
    display: flex;
    justify-content: flex-end;
    margin-top: 20px;
  }
}
</style>

