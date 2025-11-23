<template>
  <div class="supplier-review">
    <PageHeader title="供应商审核" description="审核供应商入驻申请" />
    
    <el-card shadow="never">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="待审核" name="pending">
          <el-table v-loading="loading" :data="pendingList" style="width: 100%">
            <el-table-column prop="name" label="供应商名称" width="200" />
            <el-table-column prop="contact" label="联系人" width="100" />
            <el-table-column prop="phone" label="联系电话" width="130" />
            <el-table-column prop="businessLicense" label="营业执照" width="120">
              <template #default="{ row }">
                <el-button type="primary" link @click="handleViewLicense(row)">
                  查看
                </el-button>
              </template>
            </el-table-column>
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
            <el-table-column prop="name" label="供应商名称" width="200" />
            <el-table-column prop="contact" label="联系人" width="100" />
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
        <el-form-item label="供应商">
          <el-input v-model="currentSupplier.name" disabled />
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
const currentSupplier = ref({})
const reviewForm = reactive({
  reason: ''
})

// 模拟数据
const mockPendingList = [
  {
    id: 1,
    name: '深圳家电维修公司',
    contact: '陈经理',
    phone: '13800138004',
    businessLicense: 'license_001.pdf',
    applyTime: '2023-11-20 10:30:00'
  },
  {
    id: 2,
    name: '杭州维修服务中心',
    contact: '周经理',
    phone: '13800138005',
    businessLicense: 'license_002.pdf',
    applyTime: '2023-11-21 14:20:00'
  }
]

const mockReviewedList = [
  {
    id: 3,
    name: '北京家电维修服务有限公司',
    contact: '张经理',
    reviewStatus: 'approved',
    reviewer: 'admin',
    reviewTime: '2023-11-15 16:30:00',
    reviewReason: '资质齐全,审核通过'
  },
  {
    id: 4,
    name: '无资质维修公司',
    contact: '李某',
    reviewStatus: 'rejected',
    reviewer: 'admin',
    reviewTime: '2023-11-18 10:15:00',
    reviewReason: '营业执照不清晰,无相关资质证明'
  }
]

const fetchData = async () => {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    pendingList.value = mockPendingList
    reviewedList.value = mockReviewedList
  } catch (error) {
    ElMessage.error('获取数据失败')
  } finally {
    loading.value = false
  }
}

const handleViewLicense = (row) => {
  ElMessage.info('查看营业执照功能开发中...')
}

const handleApprove = (row) => {
  currentSupplier.value = row
  reviewAction.value = 'approve'
  reviewForm.reason = ''
  reviewDialogVisible.value = true
}

const handleReject = (row) => {
  currentSupplier.value = row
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

