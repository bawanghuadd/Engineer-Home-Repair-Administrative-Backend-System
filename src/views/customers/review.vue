<template>
  <div class="customer-review">
    <PageHeader title="客户审核" description="审核客户注册申请" />
    
    <el-card shadow="never">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="待审核" name="pending">
          <el-table v-loading="loading" :data="pendingList" style="width: 100%">
            <el-table-column prop="name" label="客户姓名" width="120" />
            <el-table-column prop="phone" label="联系电话" width="130" />
            <el-table-column prop="idCard" label="身份证号" width="180" />
            <el-table-column prop="address" label="地址" min-width="200" show-overflow-tooltip />
            <el-table-column prop="applyTime" label="申请时间" width="160">
              <template #default="{ row }">
                {{ formatDate(row.applyTime) }}
              </template>
            </el-table-column>
            <el-table-column label="操作" width="150" fixed="right">
              <template #default="{ row }">
                <el-button type="success" link @click="handleApprove(row)">
                  通过
                </el-button>
                <el-button type="danger" link @click="handleReject(row)">
                  拒绝
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
        
        <el-tab-pane label="已审核" name="reviewed">
          <el-table v-loading="loading" :data="reviewedList" style="width: 100%">
            <el-table-column prop="name" label="客户姓名" width="120" />
            <el-table-column prop="phone" label="联系电话" width="130" />
            <el-table-column prop="reviewStatus" label="审核结果" width="100">
              <template #default="{ row }">
                <el-tag :type="row.reviewStatus === 'approved' ? 'success' : 'danger'">
                  {{ row.reviewStatus === 'approved' ? '已通过' : '已拒绝' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="reviewer" label="审核人" width="100" />
            <el-table-column prop="reviewTime" label="审核时间" width="160">
              <template #default="{ row }">
                {{ formatDate(row.reviewTime) }}
              </template>
            </el-table-column>
            <el-table-column prop="reviewReason" label="审核意见" min-width="200" show-overflow-tooltip />
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </el-card>
    
    <!-- 审核对话框 -->
    <el-dialog
      v-model="reviewDialogVisible"
      :title="reviewAction === 'approve' ? '审核通过' : '审核拒绝'"
      width="500px"
    >
      <el-form :model="reviewForm" label-width="100px">
        <el-form-item label="客户">
          <el-input v-model="currentCustomer.name" disabled />
        </el-form-item>
        <el-form-item label="审核意见">
          <el-input
            v-model="reviewForm.reason"
            type="textarea"
            :rows="4"
            :placeholder="reviewAction === 'approve' ? '请输入审核意见(可选)' : '请输入拒绝原因'"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="reviewDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmReview">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { formatDate } from '@/utils'
import PageHeader from '@/components/PageHeader.vue'

const loading = ref(false)
const activeTab = ref('pending')
const pendingList = ref([])
const reviewedList = ref([])

const reviewDialogVisible = ref(false)
const reviewAction = ref('')
const currentCustomer = ref({})
const reviewForm = reactive({
  reason: ''
})

const mockPendingList = [
  {
    id: 1,
    name: '赵六',
    phone: '13800138010',
    idCard: '110101199001011234',
    address: '北京市朝阳区xxx小区',
    applyTime: '2023-11-21 10:30:00'
  }
]

const mockReviewedList = [
  {
    id: 2,
    name: '张三',
    phone: '13800138000',
    reviewStatus: 'approved',
    reviewer: 'admin',
    reviewTime: '2023-11-20 16:30:00',
    reviewReason: '信息完整,审核通过'
  }
]

const fetchData = async () => {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    pendingList.value = mockPendingList
    reviewedList.value = mockReviewedList
  } finally {
    loading.value = false
  }
}

const handleApprove = (row) => {
  currentCustomer.value = row
  reviewAction.value = 'approve'
  reviewForm.reason = ''
  reviewDialogVisible.value = true
}

const handleReject = (row) => {
  currentCustomer.value = row
  reviewAction.value = 'reject'
  reviewForm.reason = ''
  reviewDialogVisible.value = true
}

const handleConfirmReview = async () => {
  if (reviewAction.value === 'reject' && !reviewForm.reason) {
    ElMessage.warning('请输入拒绝原因')
    return
  }
  
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    ElMessage.success(reviewAction.value === 'approve' ? '审核通过' : '已拒绝')
    reviewDialogVisible.value = false
    fetchData()
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

onMounted(() => {
  fetchData()
})
</script>

