<template>
  <div class="engineer-reputation">
    <PageHeader title="工程师信誉分管理" description="管理和调整工程师信誉分" />
    
    <el-card shadow="never">
      <el-table v-loading="loading" :data="engineerList" style="width: 100%">
        <el-table-column prop="name" label="工程师" width="120" />
        <el-table-column prop="phone" label="联系电话" width="130" />
        <el-table-column prop="reputation" label="当前信誉分" width="120" align="center">
          <template #default="{ row }">
            <el-tag :type="getReputationType(row.reputation)">{{ row.reputation }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="totalOrders" label="累计订单" width="100" align="center" />
        <el-table-column prop="complaintCount" label="投诉次数" width="100" align="center" />
        <el-table-column label="操作" width="150">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleAdjust(row)">调整信誉分</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    
    <el-dialog v-model="dialogVisible" title="调整信誉分" width="500px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="工程师">
          <el-input v-model="currentEngineer.name" disabled />
        </el-form-item>
        <el-form-item label="当前信誉分">
          <el-input v-model="currentEngineer.reputation" disabled />
        </el-form-item>
        <el-form-item label="调整分数">
          <el-input-number v-model="form.adjustment" :min="-50" :max="50" />
        </el-form-item>
        <el-form-item label="调整原因">
          <el-input v-model="form.reason" type="textarea" :rows="3" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirm">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import PageHeader from '@/components/PageHeader.vue'

const loading = ref(false)
const engineerList = ref([])
const dialogVisible = ref(false)
const currentEngineer = ref({})
const form = reactive({ adjustment: 0, reason: '' })

const mockEngineers = [
  { id: 1, name: '张工', phone: '13800138001', reputation: 95, totalOrders: 156, complaintCount: 2 },
  { id: 2, name: '李工', phone: '13800138002', reputation: 88, totalOrders: 142, complaintCount: 5 }
]

const getReputationType = (score) => {
  if (score >= 90) return 'success'
  if (score >= 80) return 'primary'
  if (score >= 70) return 'warning'
  return 'danger'
}

const fetchEngineerList = async () => {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    engineerList.value = mockEngineers
  } finally {
    loading.value = false
  }
}

const handleAdjust = (row) => {
  currentEngineer.value = row
  form.adjustment = 0
  form.reason = ''
  dialogVisible.value = true
}

const handleConfirm = async () => {
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    ElMessage.success('信誉分调整成功')
    dialogVisible.value = false
    fetchEngineerList()
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

onMounted(() => {
  fetchEngineerList()
})
</script>

