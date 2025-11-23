<template>
  <div class="customer-list">
    <PageHeader title="客户列表" description="管理和查看所有客户信息" />
    
    <!-- 搜索表单 -->
    <SearchForm :form-data="searchForm" @search="handleSearch" @reset="handleReset">
      <el-form-item label="客户姓名">
        <el-input v-model="searchForm.name" placeholder="请输入客户姓名" clearable />
      </el-form-item>
      <el-form-item label="联系电话">
        <el-input v-model="searchForm.phone" placeholder="请输入联系电话" clearable />
      </el-form-item>
      <el-form-item label="客户标签">
        <el-select v-model="searchForm.tag" placeholder="请选择标签" clearable>
          <el-option label="新客" value="new" />
          <el-option label="老客" value="regular" />
          <el-option label="高价值" value="vip" />
        </el-select>
      </el-form-item>
    </SearchForm>
    
    <!-- 客户表格 -->
    <el-card shadow="never">
      <el-table v-loading="loading" :data="customerList" style="width: 100%">
        <el-table-column prop="name" label="姓名" width="100" />
        <el-table-column prop="phone" label="联系电话" width="130" />
        <el-table-column prop="address" label="常用地址" min-width="200" show-overflow-tooltip />
        <el-table-column prop="tags" label="标签" width="150">
          <template #default="{ row }">
            <el-tag
              v-for="tag in row.tags"
              :key="tag"
              :type="getCustomerTagType(tag)"
              size="small"
              style="margin-right: 5px;"
            >
              {{ getCustomerTagText(tag) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="orderCount" label="订单数" width="90" align="center" />
        <el-table-column prop="totalAmount" label="消费金额" width="120" align="right">
          <template #default="{ row }">
            {{ formatMoney(row.totalAmount) }}
          </template>
        </el-table-column>
        <el-table-column prop="avgRating" label="平均评分" width="150">
          <template #default="{ row }">
            <el-rate v-model="row.avgRating" disabled show-score />
          </template>
        </el-table-column>
        <el-table-column prop="lastOrderTime" label="最近下单" width="160">
          <template #default="{ row }">
            {{ formatDate(row.lastOrderTime) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleView(row)">
              详情
            </el-button>
            <el-button type="success" link @click="handleSetTags(row)">
              设置标签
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
    
    <!-- 设置标签对话框 -->
    <el-dialog
      v-model="tagsDialogVisible"
      title="设置客户标签"
      width="500px"
    >
      <el-checkbox-group v-model="selectedTags">
        <el-checkbox label="new">新客</el-checkbox>
        <el-checkbox label="regular">老客</el-checkbox>
        <el-checkbox label="vip">高价值</el-checkbox>
      </el-checkbox-group>
      <template #footer>
        <el-button @click="tagsDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmTags">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { formatDate, formatMoney, getCustomerTagText, getCustomerTagType } from '@/utils'
import PageHeader from '@/components/PageHeader.vue'
import SearchForm from '@/components/SearchForm.vue'

const loading = ref(false)
const customerList = ref([])

const searchForm = reactive({
  name: '',
  phone: '',
  tag: ''
})

const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

const tagsDialogVisible = ref(false)
const currentCustomer = ref(null)
const selectedTags = ref([])

// 模拟客户数据
const mockCustomers = [
  {
    id: 1,
    name: '张三',
    phone: '13800138000',
    address: '北京市朝阳区xxx小区1号楼101',
    tags: ['regular', 'vip'],
    orderCount: 15,
    totalAmount: 4200,
    avgRating: 4.8,
    lastOrderTime: '2023-11-21 10:30:00'
  },
  {
    id: 2,
    name: '李四',
    phone: '13800138001',
    address: '北京市海淀区xxx小区2号楼202',
    tags: ['new'],
    orderCount: 1,
    totalAmount: 350,
    avgRating: 5.0,
    lastOrderTime: '2023-11-21 11:15:00'
  },
  {
    id: 3,
    name: '王五',
    phone: '13800138002',
    address: '北京市东城区xxx小区3号楼303',
    tags: ['regular'],
    orderCount: 8,
    totalAmount: 2100,
    avgRating: 4.5,
    lastOrderTime: '2023-11-20 09:20:00'
  }
]

const fetchCustomerList = async () => {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    customerList.value = mockCustomers
    pagination.total = mockCustomers.length
  } catch (error) {
    ElMessage.error('获取客户列表失败')
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  pagination.page = 1
  fetchCustomerList()
}

const handleReset = () => {
  Object.assign(searchForm, {
    name: '',
    phone: '',
    tag: ''
  })
  handleSearch()
}

const handleView = (row) => {
  ElMessage.info('查看详情功能开发中...')
}

const handleSetTags = (row) => {
  currentCustomer.value = row
  selectedTags.value = [...row.tags]
  tagsDialogVisible.value = true
}

const handleConfirmTags = async () => {
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    currentCustomer.value.tags = [...selectedTags.value]
    ElMessage.success('设置成功')
    tagsDialogVisible.value = false
  } catch (error) {
    ElMessage.error('设置失败')
  }
}

onMounted(() => {
  fetchCustomerList()
})
</script>

<style scoped lang="scss">
.customer-list {
  .pagination-container {
    display: flex;
    justify-content: flex-end;
    margin-top: 20px;
  }
}
</style>

