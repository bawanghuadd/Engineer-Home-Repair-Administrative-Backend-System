<template>
  <div class="order-complaints">
    <PageHeader title="订单投诉" description="处理订单相关的投诉" />
    
    <el-card shadow="never">
      <el-table v-loading="loading" :data="complaintList" style="width: 100%">
        <el-table-column prop="orderNo" label="订单编号" width="180" />
        <el-table-column prop="customerName" label="客户姓名" width="100" />
        <el-table-column prop="customerPhone" label="联系电话" width="130" />
        <el-table-column prop="engineerName" label="工程师" width="100" />
        <el-table-column prop="type" label="投诉类型" width="120">
          <template #default="{ row }">
            <el-tag :type="getComplaintTypeColor(row.type)">{{ row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="content" label="投诉内容" min-width="200" show-overflow-tooltip />
        <el-table-column prop="status" label="处理状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">{{ getStatusText(row.status) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="投诉时间" width="160">
          <template #default="{ row }">
            {{ formatDate(row.createTime) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="100" fixed="right">
          <template #default="{ row }">
            <el-button
              v-if="row.status === 'pending'"
              type="primary"
              link
              @click="handleProcess(row)"
            >
              处理
            </el-button>
            <el-button v-else type="primary" link @click="handleView(row)">
              查看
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
          @size-change="fetchComplaintList"
          @current-change="fetchComplaintList"
        />
      </div>
    </el-card>
    
    <!-- 处理对话框 -->
    <el-dialog
      v-model="processDialogVisible"
      title="处理投诉"
      width="600px"
    >
      <el-form :model="processForm" label-width="100px">
        <el-form-item label="订单编号">
          <el-input v-model="currentComplaint.orderNo" disabled />
        </el-form-item>
        <el-form-item label="投诉内容">
          <el-input v-model="currentComplaint.content" type="textarea" :rows="3" disabled />
        </el-form-item>
        <el-form-item label="处理结果">
          <el-input
            v-model="processForm.result"
            type="textarea"
            :rows="4"
            placeholder="请输入处理结果"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="processDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmProcess">确定</el-button>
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
const complaintList = ref([])

const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

const processDialogVisible = ref(false)
const currentComplaint = ref({})
const processForm = reactive({
  result: ''
})

// 模拟投诉数据
const mockComplaints = [
  {
    id: 1,
    orderNo: 'WX202311210001',
    customerName: '张三',
    customerPhone: '13800138000',
    engineerName: '张工',
    type: '服务态度',
    content: '工程师态度不好,说话很不耐烦',
    status: 'pending',
    createTime: '2023-11-21 16:30:00'
  },
  {
    id: 2,
    orderNo: 'WX202311200005',
    customerName: '李四',
    customerPhone: '13800138001',
    engineerName: '李工',
    type: '服务质量',
    content: '维修后问题依然存在,没有彻底解决',
    status: 'pending',
    createTime: '2023-11-20 14:20:00'
  },
  {
    id: 3,
    orderNo: 'WX202311190003',
    customerName: '王五',
    customerPhone: '13800138002',
    engineerName: '王工',
    type: '收费问题',
    content: '实际收费与报价不符',
    status: 'processed',
    createTime: '2023-11-19 10:15:00'
  }
]

const getComplaintTypeColor = (type) => {
  const colorMap = {
    '服务态度': 'warning',
    '服务质量': 'danger',
    '收费问题': 'primary',
    '其他': 'info'
  }
  return colorMap[type] || 'info'
}

const getStatusType = (status) => {
  return status === 'pending' ? 'warning' : 'success'
}

const getStatusText = (status) => {
  return status === 'pending' ? '待处理' : '已处理'
}

const fetchComplaintList = async () => {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    complaintList.value = mockComplaints
    pagination.total = mockComplaints.length
  } catch (error) {
    ElMessage.error('获取投诉列表失败')
  } finally {
    loading.value = false
  }
}

const handleProcess = (row) => {
  currentComplaint.value = row
  processForm.result = ''
  processDialogVisible.value = true
}

const handleConfirmProcess = async () => {
  if (!processForm.result) {
    ElMessage.warning('请输入处理结果')
    return
  }
  
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    ElMessage.success('处理成功')
    processDialogVisible.value = false
    fetchComplaintList()
  } catch (error) {
    ElMessage.error('处理失败')
  }
}

const handleView = (row) => {
  ElMessage.info('查看详情功能开发中...')
}

onMounted(() => {
  fetchComplaintList()
})
</script>

<style scoped lang="scss">
.order-complaints {
  .pagination-container {
    display: flex;
    justify-content: flex-end;
    margin-top: 20px;
  }
}
</style>

