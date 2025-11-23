<template>
  <div class="engineer-status">
    <PageHeader title="工程师状态控制" description="管理工程师的在职/离职/停用状态">
      <template #extra>
        <el-button type="primary" @click="handleExport">
          <el-icon><Download /></el-icon>
          导出数据
        </el-button>
      </template>
    </PageHeader>
    
    <!-- 多条件筛选 -->
    <SearchForm :form-data="searchForm" @search="handleSearch" @reset="handleReset">
      <el-form-item label="工程师姓名">
        <el-input v-model="searchForm.name" placeholder="请输入工程师姓名" clearable />
      </el-form-item>
      <el-form-item label="联系电话">
        <el-input v-model="searchForm.phone" placeholder="请输入联系电话" clearable />
      </el-form-item>
      <el-form-item label="擅长技能">
        <el-select v-model="searchForm.skill" placeholder="请选择" clearable>
          <el-option label="家电维修" value="家电维修" />
          <el-option label="水电维修" value="水电维修" />
          <el-option label="家具维修" value="家具维修" />
          <el-option label="门窗维修" value="门窗维修" />
        </el-select>
      </el-form-item>
      <el-form-item label="工程师状态">
        <el-select v-model="searchForm.status" placeholder="请选择" clearable>
          <el-option label="在职" value="active" />
          <el-option label="离职" value="inactive" />
          <el-option label="停用" value="suspended" />
        </el-select>
      </el-form-item>
      <el-form-item label="接单权限">
        <el-select v-model="searchForm.canAccept" placeholder="请选择" clearable>
          <el-option label="可接单" :value="true" />
          <el-option label="不可接单" :value="false" />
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
              <el-button type="success" size="small" @click="handleBatchActive">
                <el-icon><Check /></el-icon>
                批量设为在职
              </el-button>
              <el-button type="warning" size="small" @click="handleBatchSuspend">
                <el-icon><Close /></el-icon>
                批量停用
              </el-button>
              <el-button type="info" size="small" @click="handleBatchInactive">
                <el-icon><Remove /></el-icon>
                批量设为离职
              </el-button>
              <el-button type="primary" size="small" @click="handleBatchPermission(true)">
                <el-icon><Unlock /></el-icon>
                批量开启接单
              </el-button>
              <el-button type="danger" size="small" @click="handleBatchPermission(false)">
                <el-icon><Lock /></el-icon>
                批量关闭接单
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
        <el-table-column prop="name" label="工程师姓名" width="120" />
        <el-table-column prop="phone" label="联系电话" width="130" />
        <el-table-column prop="skills" label="擅长技能" width="200">
          <template #default="{ row }">
            <el-tag
              v-for="skill in row.skills"
              :key="skill"
              size="small"
              style="margin-right: 5px;"
            >
              {{ skill }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="当前状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="canAccept" label="接单权限" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.canAccept ? 'success' : 'info'" size="small">
              {{ row.canAccept ? '可接单' : '不可接单' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="currentOrders" label="当前订单" width="100" align="center" />
        <el-table-column prop="lastStatusChangeTime" label="最后状态变更" width="160">
          <template #default="{ row }">
            {{ formatDate(row.lastStatusChangeTime) }}
          </template>
        </el-table-column>
        <el-table-column prop="lastStatusChangeBy" label="变更人" width="100" />
        <el-table-column label="操作" width="280" fixed="right">
          <template #default="{ row }">
            <el-dropdown @command="(cmd) => handleStatusCommand(cmd, row)">
              <el-button type="primary" link>
                状态变更<el-icon class="el-icon--right"><ArrowDown /></el-icon>
              </el-button>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="active" :disabled="row.status === 'active'">
                    设为在职
                  </el-dropdown-item>
                  <el-dropdown-item command="suspended" :disabled="row.status === 'suspended'">
                    设为停用
                  </el-dropdown-item>
                  <el-dropdown-item command="inactive" :disabled="row.status === 'inactive'">
                    设为离职
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
            <el-button
              type="success"
              link
              @click="handlePermission(row, !row.canAccept)"
            >
              {{ row.canAccept ? '关闭接单' : '开启接单' }}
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
        <el-table-column prop="changeType" label="变更类型" width="120">
          <template #default="{ row }">
            <el-tag size="small">{{ row.changeType }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="fromValue" label="原值" width="100" />
        <el-table-column prop="toValue" label="新值" width="100" />
        <el-table-column prop="reason" label="变更原因" min-width="200" show-overflow-tooltip />
      </el-table>
    </el-dialog>
    
    <!-- 状态变更确认对话框 -->
    <el-dialog
      v-model="changeDialogVisible"
      :title="changeTitle"
      width="500px"
    >
      <el-form :model="changeForm" label-width="100px">
        <el-form-item label="工程师">
          <el-input v-model="currentRow.name" disabled />
        </el-form-item>
        <el-form-item label="当前状态">
          <el-tag :type="getStatusType(currentRow.status)">
            {{ getStatusText(currentRow.status) }}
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
import { ref, reactive, computed, onMounted } from 'vue'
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
  skill: '',
  status: '',
  canAccept: '',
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

const changeTitle = computed(() => {
  const titleMap = {
    active: '设为在职',
    suspended: '设为停用',
    inactive: '设为离职',
    permission: '接单权限变更'
  }
  return titleMap[changeAction.value] || '状态变更'
})

// 模拟数据
const mockData = [
  {
    id: 1,
    name: '张工',
    phone: '13800138001',
    skills: ['家电维修', '水电维修'],
    status: 'active',
    canAccept: true,
    currentOrders: 3,
    lastStatusChangeTime: '2023-11-20 10:30:00',
    lastStatusChangeBy: 'admin'
  },
  {
    id: 2,
    name: '李工',
    phone: '13800138002',
    skills: ['家具维修'],
    status: 'suspended',
    canAccept: false,
    currentOrders: 0,
    lastStatusChangeTime: '2023-11-19 15:20:00',
    lastStatusChangeBy: 'admin'
  },
  {
    id: 3,
    name: '王工',
    phone: '13800138003',
    skills: ['门窗维修'],
    status: 'inactive',
    canAccept: false,
    currentOrders: 0,
    lastStatusChangeTime: '2023-11-18 09:15:00',
    lastStatusChangeBy: 'admin'
  }
]

const getStatusType = (status) => {
  const map = { active: 'success', suspended: 'warning', inactive: 'info' }
  return map[status] || 'info'
}

const getStatusText = (status) => {
  const map = { active: '在职', suspended: '停用', inactive: '离职' }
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
    phone: '',
    skill: '',
    status: '',
    canAccept: '',
    dateRange: []
  })
  handleSearch()
}

const handleSelectionChange = (selection) => {
  selectedRows.value = selection
}

const handleStatusCommand = (command, row) => {
  currentRow.value = row
  changeAction.value = command
  changeForm.reason = ''
  changeDialogVisible.value = true
}

const handlePermission = (row, canAccept) => {
  currentRow.value = row
  changeAction.value = 'permission'
  changeForm.reason = ''
  changeForm.canAccept = canAccept
  changeDialogVisible.value = true
}

const handleConfirmChange = async () => {
  if (!changeForm.reason.trim()) {
    ElMessage.warning('请输入变更原因')
    return
  }
  
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    if (changeAction.value === 'permission') {
      currentRow.value.canAccept = changeForm.canAccept
      ElMessage.success(`${changeForm.canAccept ? '开启' : '关闭'}接单权限成功`)
    } else {
      currentRow.value.status = changeAction.value
      currentRow.value.lastStatusChangeTime = new Date().toLocaleString()
      currentRow.value.lastStatusChangeBy = 'admin'
      ElMessage.success(`状态变更为${getStatusText(changeAction.value)}成功`)
    }
    
    changeDialogVisible.value = false
    fetchData()
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

const handleBatchActive = async () => {
  const validRows = selectedRows.value.filter(r => r.status !== 'active')
  
  if (validRows.length === 0) {
    ElMessage.warning('没有可设为在职的工程师')
    return
  }
  
  try {
    const result = await ElMessageBox.prompt(
      `确定要批量设为在职 ${validRows.length} 个工程师吗? 请输入原因:`,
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
      r.status = 'active'
      r.lastStatusChangeTime = new Date().toLocaleString()
      r.lastStatusChangeBy = 'admin'
    })
    
    ElMessage.success(`成功设为在职 ${validRows.length} 个工程师`)
    selectedRows.value = []
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('批量操作失败')
    }
  }
}

const handleBatchSuspend = async () => {
  const validRows = selectedRows.value.filter(r => r.status !== 'suspended')
  
  if (validRows.length === 0) {
    ElMessage.warning('没有可停用的工程师')
    return
  }
  
  try {
    const result = await ElMessageBox.prompt(
      `确定要批量停用 ${validRows.length} 个工程师吗? 请输入原因:`,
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
      r.status = 'suspended'
      r.canAccept = false
      r.lastStatusChangeTime = new Date().toLocaleString()
      r.lastStatusChangeBy = 'admin'
    })
    
    ElMessage.success(`成功停用 ${validRows.length} 个工程师`)
    selectedRows.value = []
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('批量操作失败')
    }
  }
}

const handleBatchInactive = async () => {
  const validRows = selectedRows.value.filter(r => r.status !== 'inactive')
  
  if (validRows.length === 0) {
    ElMessage.warning('没有可设为离职的工程师')
    return
  }
  
  try {
    const result = await ElMessageBox.prompt(
      `确定要批量设为离职 ${validRows.length} 个工程师吗? 请输入原因:`,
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
      r.status = 'inactive'
      r.canAccept = false
      r.lastStatusChangeTime = new Date().toLocaleString()
      r.lastStatusChangeBy = 'admin'
    })
    
    ElMessage.success(`成功设为离职 ${validRows.length} 个工程师`)
    selectedRows.value = []
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('批量操作失败')
    }
  }
}

const handleBatchPermission = async (canAccept) => {
  const validRows = selectedRows.value.filter(r => r.canAccept !== canAccept && r.status === 'active')
  
  if (validRows.length === 0) {
    ElMessage.warning(`没有可${canAccept ? '开启' : '关闭'}接单权限的工程师(需为在职状态)`)
    return
  }
  
  try {
    const result = await ElMessageBox.prompt(
      `确定要批量${canAccept ? '开启' : '关闭'}接单权限 ${validRows.length} 个工程师吗? 请输入原因:`,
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
      r.canAccept = canAccept
    })
    
    ElMessage.success(`成功${canAccept ? '开启' : '关闭'}接单权限 ${validRows.length} 个工程师`)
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
      changeType: '工作状态',
      fromValue: '停用',
      toValue: '在职',
      reason: '完成整改,恢复在职'
    },
    {
      changeTime: '2023-11-19 15:20:00',
      operator: 'admin',
      changeType: '工作状态',
      fromValue: '在职',
      toValue: '停用',
      reason: '服务质量问题,临时停用'
    },
    {
      changeTime: '2023-11-18 14:30:00',
      operator: 'admin',
      changeType: '接单权限',
      fromValue: '可接单',
      toValue: '不可接单',
      reason: '订单处理不及时'
    },
    {
      changeTime: '2023-11-15 09:00:00',
      operator: 'system',
      changeType: '工作状态',
      fromValue: '离职',
      toValue: '在职',
      reason: '认证审核通过'
    }
  ]
  historyDialogVisible.value = true
}

const handleExport = () => {
  ElMessage.success('导出功能开发中...')
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped lang="scss">
.engineer-status {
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
