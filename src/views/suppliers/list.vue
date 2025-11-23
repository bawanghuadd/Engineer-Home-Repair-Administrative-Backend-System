<template>
  <div class="supplier-list">
    <PageHeader title="供应商列表" description="管理平台所有供应商信息">
      <template #extra>
        <el-button type="primary" @click="handleAdd">
          <el-icon><Plus /></el-icon>
          新增供应商
        </el-button>
      </template>
    </PageHeader>
    
    <!-- 搜索表单 -->
    <SearchForm :form-data="searchForm" @search="handleSearch" @reset="handleReset">
      <el-form-item label="供应商名称">
        <el-input v-model="searchForm.name" placeholder="请输入供应商名称" clearable />
      </el-form-item>
      <el-form-item label="联系人">
        <el-input v-model="searchForm.contact" placeholder="请输入联系人" clearable />
      </el-form-item>
      <el-form-item label="审核状态">
        <el-select v-model="searchForm.reviewStatus" placeholder="请选择状态" clearable>
          <el-option label="待审核" value="pending" />
          <el-option label="已通过" value="approved" />
          <el-option label="已拒绝" value="rejected" />
        </el-select>
      </el-form-item>
      <el-form-item label="启用状态">
        <el-select v-model="searchForm.status" placeholder="请选择状态" clearable>
          <el-option label="启用" :value="1" />
          <el-option label="禁用" :value="0" />
        </el-select>
      </el-form-item>
    </SearchForm>
    
    <!-- 供应商表格 -->
    <el-card shadow="never">
      <el-table v-loading="loading" :data="supplierList" style="width: 100%">
        <el-table-column prop="name" label="供应商名称" width="200" />
        <el-table-column prop="contact" label="联系人" width="100" />
        <el-table-column prop="phone" label="联系电话" width="130" />
        <el-table-column prop="email" label="邮箱" min-width="180" />
        <el-table-column prop="address" label="地址" min-width="200" show-overflow-tooltip />
        <el-table-column prop="companyCount" label="关联公司数" width="110" align="center" />
        <el-table-column prop="reviewStatus" label="审核状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getReviewStatusType(row.reviewStatus)">
              {{ getReviewStatusText(row.reviewStatus) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="启用状态" width="100">
          <template #default="{ row }">
            <el-switch
              v-model="row.status"
              :active-value="1"
              :inactive-value="0"
              :disabled="row.reviewStatus !== 'approved'"
              @change="handleStatusChange(row)"
            />
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="160">
          <template #default="{ row }">
            {{ formatDate(row.createTime) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="220" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleView(row)">
              查看
            </el-button>
            <el-button type="success" link @click="handleManageAdmins(row)">
              管理员
            </el-button>
            <el-button type="warning" link @click="handleEdit(row)">
              编辑
            </el-button>
            <el-button type="danger" link @click="handleDelete(row)">
              删除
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
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { formatDate } from '@/utils'
import PageHeader from '@/components/PageHeader.vue'
import SearchForm from '@/components/SearchForm.vue'

const router = useRouter()

const loading = ref(false)
const supplierList = ref([])

const searchForm = reactive({
  name: '',
  contact: '',
  reviewStatus: '',
  status: ''
})

const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

// 模拟供应商数据
const mockSuppliers = [
  {
    id: 1,
    name: '北京家电维修服务有限公司',
    contact: '张经理',
    phone: '13800138001',
    email: 'supplier1@example.com',
    address: '北京市朝阳区xxx路xxx号',
    companyCount: 5,
    reviewStatus: 'approved',
    status: 1,
    createTime: '2023-01-15 10:30:00'
  },
  {
    id: 2,
    name: '上海维修服务集团',
    contact: '李经理',
    phone: '13800138002',
    email: 'supplier2@example.com',
    address: '上海市浦东新区xxx路xxx号',
    companyCount: 8,
    reviewStatus: 'approved',
    status: 1,
    createTime: '2023-02-20 14:20:00'
  },
  {
    id: 3,
    name: '广州家居维修公司',
    contact: '王经理',
    phone: '13800138003',
    email: 'supplier3@example.com',
    address: '广州市天河区xxx路xxx号',
    companyCount: 0,
    reviewStatus: 'pending',
    status: 0,
    createTime: '2023-11-20 09:15:00'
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

const fetchSupplierList = async () => {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    supplierList.value = mockSuppliers
    pagination.total = mockSuppliers.length
  } catch (error) {
    ElMessage.error('获取供应商列表失败')
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  pagination.page = 1
  fetchSupplierList()
}

const handleReset = () => {
  Object.assign(searchForm, {
    name: '',
    contact: '',
    reviewStatus: '',
    status: ''
  })
  handleSearch()
}

const handleAdd = () => {
  ElMessage.info('新增供应商功能开发中...')
}

const handleView = (row) => {
  ElMessage.info('查看供应商详情功能开发中...')
}

const handleManageAdmins = (row) => {
  router.push(`/suppliers/admins?supplierId=${row.id}`)
}

const handleEdit = (row) => {
  ElMessage.info('编辑供应商功能开发中...')
}

const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该供应商吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      ElMessage.success('删除成功')
      fetchSupplierList()
    } catch (error) {
      ElMessage.error('删除失败')
    }
  }).catch(() => {})
}

const handleStatusChange = async (row) => {
  try {
    await new Promise(resolve => setTimeout(resolve, 300))
    ElMessage.success(`已${row.status ? '启用' : '禁用'}`)
  } catch (error) {
    ElMessage.error('操作失败')
    row.status = row.status ? 0 : 1
  }
}

onMounted(() => {
  fetchSupplierList()
})
</script>

<style scoped lang="scss">
.supplier-list {
  .pagination-container {
    display: flex;
    justify-content: flex-end;
    margin-top: 20px;
  }
}
</style>

