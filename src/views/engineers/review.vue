<template>
  <div class="engineer-review">
    <PageHeader title="资质审核" description="审核工程师的资质信息" />
    
    <el-card shadow="never">
      <el-table v-loading="loading" :data="reviewList" style="width: 100%">
        <el-table-column prop="name" label="姓名" width="100" />
        <el-table-column prop="phone" label="联系电话" width="130" />
        <el-table-column prop="idCard" label="身份证号" width="180" />
        <el-table-column prop="skills" label="擅长技能" width="150">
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
        <el-table-column prop="certificates" label="资质证书" min-width="200">
          <template #default="{ row }">
            <el-space>
              <el-image
                v-for="(cert, index) in row.certificates"
                :key="index"
                :src="cert"
                :preview-src-list="row.certificates"
                :initial-index="index"
                style="width: 60px; height: 60px;"
                fit="cover"
              />
            </el-space>
          </template>
        </el-table-column>
        <el-table-column prop="submitTime" label="提交时间" width="160">
          <template #default="{ row }">
            {{ formatDate(row.submitTime) }}
          </template>
        </el-table-column>
        <el-table-column prop="reviewStatus" label="审核状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getReviewStatusType(row.reviewStatus)">
              {{ getReviewStatusText(row.reviewStatus) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button
              v-if="row.reviewStatus === 'pending'"
              type="success"
              link
              @click="handleReview(row, 'approved')"
            >
              通过
            </el-button>
            <el-button
              v-if="row.reviewStatus === 'pending'"
              type="danger"
              link
              @click="handleReview(row, 'rejected')"
            >
              拒绝
            </el-button>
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
          @size-change="fetchReviewList"
          @current-change="fetchReviewList"
        />
      </div>
    </el-card>
    
    <!-- 审核对话框 -->
    <el-dialog
      v-model="reviewDialogVisible"
      :title="reviewAction === 'approved' ? '审核通过' : '审核拒绝'"
      width="500px"
    >
      <el-form :model="reviewForm" label-width="100px">
        <el-form-item label="工程师">
          <el-input v-model="currentEngineer.name" disabled />
        </el-form-item>
        <el-form-item label="审核意见">
          <el-input
            v-model="reviewForm.reason"
            type="textarea"
            :rows="4"
            :placeholder="reviewAction === 'approved' ? '请输入审核意见(可选)' : '请输入拒绝原因'"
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
const reviewList = ref([])

const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

const reviewDialogVisible = ref(false)
const reviewAction = ref('')
const currentEngineer = ref({})
const reviewForm = reactive({
  reason: ''
})

// 模拟审核数据
const mockReviewList = [
  {
    id: 1,
    name: '赵工',
    phone: '13800138005',
    idCard: '110101199005051234',
    skills: ['家电维修'],
    certificates: [
      'https://via.placeholder.com/300x400?text=证书1',
      'https://via.placeholder.com/300x400?text=证书2'
    ],
    submitTime: '2023-11-21 09:30:00',
    reviewStatus: 'pending'
  },
  {
    id: 2,
    name: '钱工',
    phone: '13800138006',
    idCard: '110101199006061234',
    skills: ['水电维修', '门窗维修'],
    certificates: [
      'https://via.placeholder.com/300x400?text=证书1'
    ],
    submitTime: '2023-11-21 10:15:00',
    reviewStatus: 'pending'
  },
  {
    id: 3,
    name: '孙工',
    phone: '13800138007',
    idCard: '110101199007071234',
    skills: ['家具维修'],
    certificates: [
      'https://via.placeholder.com/300x400?text=证书1',
      'https://via.placeholder.com/300x400?text=证书2',
      'https://via.placeholder.com/300x400?text=证书3'
    ],
    submitTime: '2023-11-20 14:20:00',
    reviewStatus: 'approved'
  }
]

const getReviewStatusType = (status) => {
  const typeMap = {
    pending: 'warning',
    approved: 'success',
    rejected: 'danger'
  }
  return typeMap[status] || 'info'
}

const getReviewStatusText = (status) => {
  const textMap = {
    pending: '待审核',
    approved: '已通过',
    rejected: '已拒绝'
  }
  return textMap[status] || '未知'
}

const fetchReviewList = async () => {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    reviewList.value = mockReviewList
    pagination.total = mockReviewList.length
  } catch (error) {
    ElMessage.error('获取审核列表失败')
  } finally {
    loading.value = false
  }
}

const handleReview = (row, action) => {
  currentEngineer.value = row
  reviewAction.value = action
  reviewForm.reason = ''
  reviewDialogVisible.value = true
}

const handleConfirmReview = async () => {
  if (reviewAction.value === 'rejected' && !reviewForm.reason) {
    ElMessage.warning('请输入拒绝原因')
    return
  }
  
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    ElMessage.success(reviewAction.value === 'approved' ? '审核通过' : '已拒绝')
    reviewDialogVisible.value = false
    fetchReviewList()
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

const handleViewDetail = (row) => {
  ElMessage.info('查看详情功能开发中...')
}

onMounted(() => {
  fetchReviewList()
})
</script>

<style scoped lang="scss">
.engineer-review {
  .pagination-container {
    display: flex;
    justify-content: flex-end;
    margin-top: 20px;
  }
}
</style>

