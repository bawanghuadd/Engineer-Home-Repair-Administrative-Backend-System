<template>
  <div class="order-list">
    <PageHeader title="订单列表" description="管理和查看所有维修订单">
      <template #extra>
        <el-button type="primary" @click="handleExport">
          <el-icon><Download /></el-icon>
          导出订单
        </el-button>
      </template>
    </PageHeader>
    
    <!-- 搜索表单 -->
    <SearchForm :form-data="searchForm" @search="handleSearch" @reset="handleReset">
      <el-form-item label="订单编号">
        <el-input v-model="searchForm.orderNo" placeholder="请输入订单编号" clearable />
      </el-form-item>
      <el-form-item label="客户姓名">
        <el-input v-model="searchForm.customerName" placeholder="请输入客户姓名" clearable />
      </el-form-item>
      <el-form-item label="订单类型">
        <el-select v-model="searchForm.orderType" placeholder="请选择订单类型" clearable>
          <el-option label="项目型" :value="1" />
          <el-option label="服务型" :value="2" />
        </el-select>
      </el-form-item>
      <el-form-item label="订单状态">
        <el-select v-model="searchForm.status" placeholder="请选择状态" clearable>
          <el-option label="待付款" :value="1" />
          <el-option label="待接单" :value="2" />
          <el-option label="已接单" :value="3" />
          <el-option label="已签约" :value="4" />
          <el-option label="服务中" :value="5" />
          <el-option label="待验收" :value="6" />
          <el-option label="已完成" :value="8" />
          <el-option label="售后中" :value="9" />
          <el-option label="已取消" :value="10" />
        </el-select>
      </el-form-item>
      <el-form-item label="预计工期">
        <el-date-picker
          v-model="searchForm.dateRange"
          type="datetimerange"
          range-separator="至"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
          value-format="YYYY-MM-DD HH:mm:ss"
        />
      </el-form-item>
    </SearchForm>
    
    <!-- 订单表格 -->
    <el-card shadow="never">
      <el-table
        v-loading="loading"
        :data="orderList"
        style="width: 100%"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55" fixed="left" />
        <el-table-column prop="orderNo" label="订单编号" width="180" fixed="left" />
        <el-table-column prop="customerName" label="客户姓名" width="100" />
        <el-table-column prop="customerPhone" label="联系电话" width="120" />
        <el-table-column prop="serviceType" label="服务类型" width="100" />
        <el-table-column prop="address" label="服务地址" min-width="180" show-overflow-tooltip />
        <el-table-column prop="engineerName" label="工程师" width="90">
          <template #default="{ row }">
            <span v-if="row.engineerName">{{ row.engineerName }}</span>
            <el-tag v-else type="info" size="small">未分配</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="amount" label="订单金额" width="100" align="right">
          <template #default="{ row }">
            {{ formatMoney(row.amount) }}
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="110">
          <template #default="{ row }">
            <el-tag :type="getOrderStatusType(row.status)" size="small">
              {{ getOrderStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="155" fixed="right">
          <template #default="{ row }">
            <div class="time-cell">
              <div>{{ formatDate(row.createTime, 'YYYY-MM-DD') }}</div>
              <div>{{ formatDate(row.createTime, 'HH:mm:ss') }}</div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="280" fixed="right">
          <template #default="{ row }">
            <div class="action-buttons">
              <!-- 主要操作按钮 -->
              <el-button type="primary" link size="small" @click="handleView(row)">
                <el-icon><View /></el-icon>
                详情
              </el-button>
              
              <!-- 根据状态显示快捷操作 -->
              <el-button
                v-if="row.status === 'pending'"
                type="success"
                link
                size="small"
                @click="handleAssign(row)"
              >
                <el-icon><User /></el-icon>
                分配
              </el-button>
              
              <!-- 更多操作下拉菜单 -->
              <el-dropdown @command="(cmd) => handleCommand(cmd, row)" trigger="click">
                <el-button type="primary" link size="small">
                  更多
                  <el-icon class="el-icon--right"><ArrowDown /></el-icon>
                </el-button>
                <template #dropdown>
                  <el-dropdown-menu>
                    <!-- 查看相关 -->
                    <el-dropdown-item command="status">
                      <el-icon><Clock /></el-icon>
                      查看进度
                    </el-dropdown-item>
                    <el-dropdown-item command="edit">
                      <el-icon><Edit /></el-icon>
                      编辑订单
                    </el-dropdown-item>
                    <el-dropdown-item divided command="print">
                      <el-icon><Printer /></el-icon>
                      打印订单
                    </el-dropdown-item>
                    
                    <!-- 状态操作 -->
                    <template v-if="row.status === 'pending'">
                      <el-dropdown-item divided command="cancel">
                        <el-icon><Close /></el-icon>
                        取消订单
                      </el-dropdown-item>
                    </template>
                    <template v-else-if="row.status === 'accepted'">
                      <el-dropdown-item divided command="cancel">
                        <el-icon><Close /></el-icon>
                        取消订单
                      </el-dropdown-item>
                    </template>
                    <template v-else-if="row.status === 'completed'">
                      <el-dropdown-item divided command="refund">
                        <el-icon><RefreshLeft /></el-icon>
                        申请退款
                      </el-dropdown-item>
                    </template>
                    
                    <!-- 其他操作 -->
                    <el-dropdown-item divided command="delete" v-if="['cancelled', 'refunded'].includes(row.status)">
                      <el-icon><Delete /></el-icon>
                      删除订单
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
            </div>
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
    
    <!-- 查看状态进度对话框 -->
    <el-dialog
      v-model="statusDialogVisible"
      title="订单状态进度"
      width="600px"
    >
      <div v-if="currentOrder.orderNo" class="status-dialog-content">
        <div class="order-info">
          <el-descriptions :column="2" border size="small">
            <el-descriptions-item label="订单编号">{{ currentOrder.orderNo }}</el-descriptions-item>
            <el-descriptions-item label="当前状态">
              <el-tag :type="getOrderStatusType(currentOrder.status)">
                {{ getOrderStatusText(currentOrder.status) }}
              </el-tag>
            </el-descriptions-item>
          </el-descriptions>
        </div>
        <div class="timeline-container">
          <OrderTimeline
            :current-status="currentOrder.status"
            :status-times="currentOrder.statusTimes || {}"
          />
        </div>
      </div>
      <template #footer>
        <el-button @click="statusDialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>
    
    <!-- 分配工程师对话框 -->
    <el-dialog
      v-model="assignDialogVisible"
      title="分配工程师"
      width="600px"
    >
      <el-form :model="assignForm" label-width="100px">
        <el-form-item label="订单编号">
          <el-input v-model="currentOrder.orderNo" disabled />
        </el-form-item>
        <el-form-item label="选择工程师">
          <el-select v-model="assignForm.engineerId" placeholder="请选择工程师" style="width: 100%">
            <el-option
              v-for="engineer in availableEngineers"
              :key="engineer.id"
              :label="`${engineer.name} - ${engineer.phone}`"
              :value="engineer.id"
            >
              <div style="display: flex; justify-content: space-between;">
                <span>{{ engineer.name }}</span>
                <span style="color: #909399;">当前订单: {{ engineer.currentOrders }}</span>
              </div>
            </el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="assignDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmAssign">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { formatDate, formatMoney, getOrderStatusText, getOrderStatusType } from '@/utils'
import PageHeader from '@/components/PageHeader.vue'
import SearchForm from '@/components/SearchForm.vue'
import OrderTimeline from '@/components/OrderTimeline.vue'
import { getOrdersListByAdmin, getEngineerOrderDetail } from '@/api/order'

const router = useRouter()

const loading = ref(false)
const orderList = ref([])
const selectedOrders = ref([])

const searchForm = reactive({
  orderNo: '',
  customerName: '',
  orderType: '',
  status: '',
  dateRange: []
})

const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

const statusDialogVisible = ref(false)
const assignDialogVisible = ref(false)
const currentOrder = ref({})
const assignForm = reactive({
  engineerId: ''
})

const availableEngineers = ref([
  { id: 1, name: '张工', phone: '13800138001', currentOrders: 3 },
  { id: 2, name: '李工', phone: '13800138002', currentOrders: 5 },
  { id: 3, name: '王工', phone: '13800138003', currentOrders: 2 },
  { id: 4, name: '刘工', phone: '13800138004', currentOrders: 4 }
])

// 模拟订单数据
const mockOrders = [
  {
    id: 1,
    orderNo: 'WX202311210001',
    customerName: '张三',
    customerPhone: '13800138000',
    serviceType: '家电维修',
    address: '北京市朝阳区xxx小区1号楼101',
    engineerName: '张工',
    amount: 280,
    status: 'processing',
    createTime: '2023-11-21 10:30:00'
  },
  {
    id: 2,
    orderNo: 'WX202311210002',
    customerName: '李四',
    customerPhone: '13800138001',
    serviceType: '水电维修',
    address: '北京市海淀区xxx小区2号楼202',
    engineerName: '',
    amount: 350,
    status: 'pending',
    createTime: '2023-11-21 11:15:00'
  },
  {
    id: 3,
    orderNo: 'WX202311210003',
    customerName: '王五',
    customerPhone: '13800138002',
    serviceType: '家具维修',
    address: '北京市东城区xxx小区3号楼303',
    engineerName: '李工',
    amount: 180,
    status: 'completed',
    createTime: '2023-11-21 09:20:00'
  },
  {
    id: 4,
    orderNo: 'WX202311210004',
    customerName: '赵六',
    customerPhone: '13800138003',
    serviceType: '门窗维修',
    address: '北京市西城区xxx小区4号楼404',
    engineerName: '王工',
    amount: 420,
    status: 'accepted',
    createTime: '2023-11-21 14:45:00'
  },
  {
    id: 5,
    orderNo: 'WX202311210005',
    customerName: '孙七',
    customerPhone: '13800138004',
    serviceType: '家电维修',
    address: '北京市丰台区xxx小区5号楼505',
    engineerName: '',
    amount: 220,
    status: 'pending',
    createTime: '2023-11-21 15:30:00'
  }
]

const fetchOrderList = async () => {
  loading.value = true
  try {
    // 构建请求参数(符合OrderQueryDTO)
    const requestData = {
      pageNum: pagination.page,
      pageSize: pagination.size
    }
    
    // 添加筛选条件(只添加有值的字段)
    if (searchForm.orderNo) {
      requestData.orderNo = searchForm.orderNo
    }
    if (searchForm.customerName) {
      requestData.customerName = searchForm.customerName
    }
    if (searchForm.orderType) {
      requestData.orderType = searchForm.orderType
    }
    if (searchForm.status) {
      requestData.status = searchForm.status
    }
    
    // 处理预计工期日期范围
    if (searchForm.dateRange && searchForm.dateRange.length === 2) {
      requestData.estimatedDurationStart = searchForm.dateRange[0]
      requestData.estimatedDurationEnd = searchForm.dateRange[1]
    }
    
    console.log('请求参数:', requestData)
    
    // 调用后端API
    const response = await getOrdersListByAdmin(requestData)
    
    console.log('响应数据:', response)
    
    // 处理返回数据
    if (response.code === 200 && response.data) {
      orderList.value = response.data.list || response.data.records || []
      pagination.total = response.data.total || 0
    }
  } catch (error) {
    console.error('获取订单列表失败:', error)
    ElMessage.error('获取订单列表失败')
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  pagination.page = 1
  fetchOrderList()
}

const handleReset = () => {
  Object.assign(searchForm, {
    orderNo: '',
    customerName: '',
    orderType: '',
    status: '',
    dateRange: []
  })
  handleSearch()
}

const handleSelectionChange = (selection) => {
  selectedOrders.value = selection
}

const handleView = (row) => {
  router.push(`/orders/detail/${row.id}`)
}

const handleViewStatus = async (row) => {
  try {
    loading.value = true
    // 调用API获取订单详情
    const response = await getEngineerOrderDetail(row.id)
    
    if (response.code === 200 && response.data) {
      const orderDetail = response.data
      currentOrder.value = {
        ...orderDetail,
        // 从后端返回的数据中提取状态时间
        statusTimes: {
          quoteReviewTime: orderDetail.quoteReviewTime || orderDetail.createTime,
          paymentTime: orderDetail.paymentTime,
          paidTime: orderDetail.paidTime,
          pendingTime: orderDetail.pendingTime,
          acceptingTime: orderDetail.acceptingTime,
          communicatingTime: orderDetail.communicatingTime,
          processingTime: orderDetail.processingTime,
          reviewTime: orderDetail.reviewTime,
          completedTime: orderDetail.completedTime || orderDetail.completedAt
        }
      }
      statusDialogVisible.value = true
    } else {
      ElMessage.error('获取订单详情失败')
    }
  } catch (error) {
    console.error('获取订单详情失败:', error)
    ElMessage.error('获取订单详情失败')
    // 如果API调用失败，使用列表中的数据作为备用
    currentOrder.value = {
      ...row,
      statusTimes: {
        quoteReviewTime: row.createTime,
        paymentTime: row.status === 'pending_payment' ? null : row.createTime,
        paidTime: row.status === 'paid' ? row.createTime : null,
        pendingTime: row.status === 'pending' ? row.createTime : null,
        acceptingTime: row.status === 'accepting' ? row.createTime : null,
        communicatingTime: row.status === 'communicating' ? row.createTime : null,
        processingTime: row.status === 'processing' ? row.createTime : null,
        reviewTime: row.status === 'pending_review' ? row.createTime : null,
        completedTime: row.status === 'completed' ? row.createTime : null
      }
    }
    statusDialogVisible.value = true
  } finally {
    loading.value = false
  }
}

const handleAssign = (row) => {
  currentOrder.value = row
  assignForm.engineerId = ''
  assignDialogVisible.value = true
}

const handleConfirmAssign = async () => {
  if (!assignForm.engineerId) {
    ElMessage.warning('请选择工程师')
    return
  }
  
  try {
    // 模拟API请求
    await new Promise(resolve => setTimeout(resolve, 500))
    ElMessage.success('分配成功')
    assignDialogVisible.value = false
    fetchOrderList()
  } catch (error) {
    ElMessage.error('分配失败')
  }
}

const handleCommand = (command, row) => {
  switch (command) {
    case 'status':
      handleViewStatus(row)
      break
    case 'edit':
      handleEdit(row)
      break
    case 'print':
      handlePrint(row)
      break
    case 'cancel':
      handleCancel(row)
      break
    case 'refund':
      handleRefund(row)
      break
    case 'delete':
      handleDelete(row)
      break
  }
}

const handleEdit = (row) => {
  ElMessage.info('编辑功能开发中...')
}

const handlePrint = (row) => {
  ElMessage.info('打印订单: ' + row.orderNo)
  // 实际项目中可以打开打印页面
  // window.open(`/print/order/${row.id}`, '_blank')
}

const handleCancel = (row) => {
  ElMessageBox.confirm('确定要取消该订单吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      ElMessage.success('订单已取消')
      fetchOrderList()
    } catch (error) {
      ElMessage.error('取消失败')
    }
  }).catch(() => {})
}

const handleRefund = (row) => {
  ElMessageBox.confirm('确定要退款该订单吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      ElMessage.success('退款成功')
      fetchOrderList()
    } catch (error) {
      ElMessage.error('退款失败')
    }
  }).catch(() => {})
}

const handleDelete = (row) => {
  ElMessageBox.confirm(
    '删除后将无法恢复，确定要删除该订单吗?',
    '删除订单',
    {
      confirmButtonText: '确定删除',
      cancelButtonText: '取消',
      type: 'error'
    }
  ).then(async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      ElMessage.success('订单已删除')
      fetchOrderList()
    } catch (error) {
      ElMessage.error('删除失败')
    }
  }).catch(() => {})
}

const handleExport = () => {
  ElMessage.success('导出功能开发中...')
}

onMounted(() => {
  fetchOrderList()
})
</script>

<style scoped lang="scss">
.order-list {
  .pagination-container {
    display: flex;
    justify-content: flex-end;
    margin-top: 20px;
  }
  
  .action-buttons {
    display: flex;
    align-items: center;
    gap: 4px;
    flex-wrap: nowrap;
    
    .el-button {
      margin: 0;
      padding: 4px 8px;
    }
  }
  
  .status-dialog-content {
    .order-info {
      margin-bottom: 20px;
    }
    
    .timeline-container {
      padding: 10px 0;
    }
  }
  
  .time-cell {
    line-height: 1.5;
    
    div {
      white-space: nowrap;
    }
  }
}
</style>

