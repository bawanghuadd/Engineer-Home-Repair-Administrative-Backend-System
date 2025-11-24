<template>
  <div class="order-status">
    <PageHeader title="订单状态变更" description="管理订单状态流转和审核">
      <template #extra>
        <el-button type="primary" @click="handleBatchProcess">
          <el-icon><Check /></el-icon>
          批量处理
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
      <el-form-item label="当前状态">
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
    
    <!-- 订单状态表格 -->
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
        <el-table-column prop="status" label="当前状态" width="120">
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
              <!-- 查看详情按钮 - 所有状态都显示 -->
              <el-button type="primary" link size="small" @click="handleViewDetail(row)">
                <el-icon><View /></el-icon>
                详情
              </el-button>
              
              <!-- 待审核(报价)状态 -->
              <template v-if="row.status === 'pending_quote_review'">
                <el-button type="success" link size="small" @click="handleReviewQuote(row)">
                  <el-icon><Select /></el-icon>
                  审核
                </el-button>
                <el-dropdown @command="(cmd) => handleQuoteCommand(cmd, row)" trigger="click">
                  <el-button type="primary" link size="small">
                    更多
                    <el-icon class="el-icon--right"><ArrowDown /></el-icon>
                  </el-button>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item command="status">
                        <el-icon><Clock /></el-icon>
                        查看进度
                      </el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </template>
              
              <!-- 待付款状态 -->
              <template v-else-if="row.status === 'pending_payment'">
                <el-button type="success" link size="small" @click="handleEditAmount(row)">
                  <el-icon><Money /></el-icon>
                  编辑金额
                </el-button>
                <el-dropdown @command="(cmd) => handlePaymentCommand(cmd, row)" trigger="click">
                  <el-button type="primary" link size="small">
                    更多
                    <el-icon class="el-icon--right"><ArrowDown /></el-icon>
                  </el-button>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item command="status">
                        <el-icon><Clock /></el-icon>
                        查看进度
                      </el-dropdown-item>
                      <el-dropdown-item command="reminder">
                        <el-icon><Bell /></el-icon>
                        催付提醒
                      </el-dropdown-item>
                      <el-dropdown-item divided command="change">
                        <el-icon><Edit /></el-icon>
                        变更状态
                      </el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </template>
              
              <!-- 待接单状态 -->
              <template v-else-if="row.status === 'pending'">
                <el-button type="success" link size="small" @click="handleAssignEngineer(row)">
                  <el-icon><User /></el-icon>
                  分配工程师
                </el-button>
                <el-dropdown @command="(cmd) => handlePendingCommand(cmd, row)" trigger="click">
                  <el-button type="primary" link size="small">
                    更多
                    <el-icon class="el-icon--right"><ArrowDown /></el-icon>
                  </el-button>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item command="status">
                        <el-icon><Clock /></el-icon>
                        查看进度
                      </el-dropdown-item>
                      <el-dropdown-item command="pool">
                        <el-icon><Grid /></el-icon>
                        查看接单池
                      </el-dropdown-item>
                      <el-dropdown-item divided command="change">
                        <el-icon><Edit /></el-icon>
                        变更状态
                      </el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </template>
              
              <!-- 待审核(完工)状态 -->
              <template v-else-if="row.status === 'pending_review'">
                <el-button type="success" link size="small" @click="handleReviewCompletion(row)">
                  <el-icon><Select /></el-icon>
                  审核
                </el-button>
                <el-dropdown @command="(cmd) => handleReviewCommand(cmd, row)" trigger="click">
                  <el-button type="primary" link size="small">
                    更多
                    <el-icon class="el-icon--right"><ArrowDown /></el-icon>
                  </el-button>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item command="status">
                        <el-icon><Clock /></el-icon>
                        查看进度
                      </el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </template>
              
              <!-- 其他状态 -->
              <template v-else>
                <el-dropdown @command="(cmd) => handleOtherCommand(cmd, row)" trigger="click">
                  <el-button type="primary" link size="small">
                    更多
                    <el-icon class="el-icon--right"><ArrowDown /></el-icon>
                  </el-button>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item command="status">
                        <el-icon><Clock /></el-icon>
                        查看进度
                      </el-dropdown-item>
                      <el-dropdown-item command="change">
                        <el-icon><Edit /></el-icon>
                        变更状态
                      </el-dropdown-item>
                      <el-dropdown-item divided command="print">
                        <el-icon><Printer /></el-icon>
                        打印订单
                      </el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </template>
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
    
    <!-- 编辑核算金额对话框 -->
    <el-dialog
      v-model="editAmountDialogVisible"
      title="编辑核算金额"
      width="500px"
    >
      <el-form :model="editAmountForm" label-width="100px">
        <el-form-item label="订单编号">
          <el-input v-model="currentOrder.orderNo" disabled />
        </el-form-item>
        <el-form-item label="原金额">
          <el-input :model-value="formatMoney(currentOrder.amount)" disabled />
        </el-form-item>
        <el-form-item label="核算金额" required>
          <el-input-number
            v-model="editAmountForm.newAmount"
            :min="0"
            :precision="2"
            :step="10"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="调整原因">
          <el-input
            v-model="editAmountForm.reason"
            type="textarea"
            :rows="3"
            placeholder="请输入金额调整原因"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editAmountDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmEditAmount">确定并发送提醒</el-button>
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
        <el-form-item label="服务类型">
          <el-input v-model="currentOrder.serviceType" disabled />
        </el-form-item>
        <el-form-item label="选择工程师" required>
          <el-select v-model="assignForm.engineerId" placeholder="请选择工程师" style="width: 100%">
            <el-option
              v-for="engineer in availableEngineers"
              :key="engineer.id"
              :label="`${engineer.name} - ${engineer.phone}`"
              :value="engineer.id"
            >
              <div style="display: flex; justify-content: space-between;">
                <span>{{ engineer.name }} ({{ engineer.skills.join('、') }})</span>
                <span style="color: #909399;">当前订单: {{ engineer.currentOrders }}</span>
              </div>
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="备注">
          <el-input
            v-model="assignForm.remark"
            type="textarea"
            :rows="2"
            placeholder="给工程师的备注信息"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="assignDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmAssign">确定分配</el-button>
      </template>
    </el-dialog>
    
    <!-- 查看接单池对话框 -->
    <el-dialog
      v-model="poolDialogVisible"
      title="接单池"
      width="700px"
    >
      <div class="pool-info">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="订单编号">{{ currentOrder.orderNo }}</el-descriptions-item>
          <el-descriptions-item label="服务类型">{{ currentOrder.serviceType }}</el-descriptions-item>
          <el-descriptions-item label="发布时间">{{ formatDate(currentOrder.createTime) }}</el-descriptions-item>
          <el-descriptions-item label="抢单人数">{{ poolEngineers.length }}</el-descriptions-item>
        </el-descriptions>
      </div>
      
      <div class="pool-engineers" style="margin-top: 20px;">
        <el-table :data="poolEngineers" style="width: 100%">
          <el-table-column prop="name" label="工程师" width="100" />
          <el-table-column prop="phone" label="联系电话" width="130" />
          <el-table-column prop="skills" label="技能标签" min-width="150">
            <template #default="{ row }">
              <el-tag v-for="skill in row.skills" :key="skill" size="small" style="margin-right: 5px;">
                {{ skill }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="reputation" label="信誉分" width="80" align="center" />
          <el-table-column prop="grabTime" label="抢单时间" width="160">
            <template #default="{ row }">
              {{ formatDate(row.grabTime) }}
            </template>
          </el-table-column>
          <el-table-column label="操作" width="100">
            <template #default="{ row }">
              <el-button type="primary" link @click="handleSelectFromPool(row)">
                选择
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <template #footer>
        <el-button @click="poolDialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>
    
    <!-- 审核对话框 -->
    <el-dialog
      v-model="reviewDialogVisible"
      title="订单审核"
      width="600px"
    >
      <el-form :model="reviewForm" label-width="100px">
        <el-form-item label="订单编号">
          <el-input v-model="currentOrder.orderNo" disabled />
        </el-form-item>
        <el-form-item label="客户姓名">
          <el-input v-model="currentOrder.customerName" disabled />
        </el-form-item>
        <el-form-item label="联系电话">
          <el-input v-model="currentOrder.customerPhone" disabled />
        </el-form-item>
        <el-form-item label="服务类型">
          <el-input v-model="currentOrder.serviceType" disabled />
        </el-form-item>
        <el-form-item label="服务地址" v-if="currentOrder.address">
          <el-input v-model="currentOrder.address" disabled type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="需求描述" v-if="currentOrder.description">
          <el-input v-model="currentOrder.description" disabled type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="报价金额" v-if="currentOrder.status === 'pending_quote_review'">
          <el-input :model-value="formatMoney(currentOrder.quoteAmount || currentOrder.amount)" disabled>
            <template #prepend>
              <span style="color: #f56c6c; font-weight: bold;">¥</span>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item label="审核意见">
          <el-input
            v-model="reviewForm.comment"
            type="textarea"
            :rows="4"
            placeholder="请填写审核意见或驳回原因"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button type="danger" @click="handleRejectInDialog">驳回</el-button>
        <el-button type="success" @click="handleApprove">通过</el-button>
      </template>
    </el-dialog>
    
    <!-- 变更状态对话框 -->
    <el-dialog
      v-model="changeStatusDialogVisible"
      title="变更订单状态"
      width="500px"
    >
      <el-form :model="changeStatusForm" label-width="100px">
        <el-form-item label="订单编号">
          <el-input v-model="currentOrder.orderNo" disabled />
        </el-form-item>
        <el-form-item label="当前状态">
          <el-tag :type="getOrderStatusType(currentOrder.status)">
            {{ getOrderStatusText(currentOrder.status) }}
          </el-tag>
        </el-form-item>
        <el-form-item label="目标状态" required>
          <el-select v-model="changeStatusForm.targetStatus" placeholder="请选择目标状态" style="width: 100%">
            <el-option label="待审核(报价)" value="pending_quote_review" />
            <el-option label="待付款" value="pending_payment" />
            <el-option label="已付款" value="paid" />
            <el-option label="待接单" value="pending" />
            <el-option label="接单中" value="accepting" />
            <el-option label="沟通中" value="communicating" />
            <el-option label="维修中" value="processing" />
            <el-option label="待审核(完工)" value="pending_review" />
            <el-option label="已完成" value="completed" />
            <el-option label="已取消" value="cancelled" />
            <el-option label="已退款" value="refunded" />
          </el-select>
        </el-form-item>
        <el-form-item label="变更原因" required>
          <el-input
            v-model="changeStatusForm.reason"
            type="textarea"
            :rows="3"
            placeholder="请输入状态变更原因"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="changeStatusDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmChangeStatus">确定变更</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { formatDate, formatMoney, getOrderStatusText, getOrderStatusType } from '@/utils'
import { getOrdersListByAdmin, auditOrder } from '@/api/order'
import PageHeader from '@/components/PageHeader.vue'
import SearchForm from '@/components/SearchForm.vue'
import OrderTimeline from '@/components/OrderTimeline.vue'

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

// 状态进度对话框
const statusDialogVisible = ref(false)

// 编辑金额相关
const editAmountDialogVisible = ref(false)
const editAmountForm = reactive({
  newAmount: 0,
  reason: ''
})

// 分配工程师相关
const assignDialogVisible = ref(false)
const assignForm = reactive({
  engineerId: '',
  remark: ''
})

const availableEngineers = ref([
  { id: 1, name: '张工', phone: '13800138001', currentOrders: 3, skills: ['家电维修', '电路维修'] },
  { id: 2, name: '李工', phone: '13800138002', currentOrders: 5, skills: ['水电维修', '管道维修'] },
  { id: 3, name: '王工', phone: '13800138003', currentOrders: 2, skills: ['家具维修', '门窗维修'] },
  { id: 4, name: '刘工', phone: '13800138004', currentOrders: 4, skills: ['家电维修', '空调维修'] }
])

// 接单池相关
const poolDialogVisible = ref(false)
const poolEngineers = ref([
  { id: 1, name: '张工', phone: '13800138001', skills: ['家电维修', '电路维修'], reputation: 95, grabTime: '2023-11-21 10:35:00' },
  { id: 2, name: '李工', phone: '13800138002', skills: ['家电维修', '空调维修'], reputation: 92, grabTime: '2023-11-21 10:38:00' },
  { id: 3, name: '赵工', phone: '13800138005', skills: ['家电维修'], reputation: 88, grabTime: '2023-11-21 10:42:00' }
])

// 审核相关
const reviewDialogVisible = ref(false)
const reviewType = ref('approve') // approve 或 reject
const reviewForm = reactive({
  comment: ''
})

// 变更状态相关
const changeStatusDialogVisible = ref(false)
const changeStatusForm = reactive({
  targetStatus: '',
  reason: ''
})

const currentOrder = ref({})

// 模拟订单数据
const mockOrders = [
  {
    id: 1,
    orderNo: 'WX202311210001',
    customerName: '张三',
    customerPhone: '13800138000',
    serviceType: '家电维修',
    address: '北京市朝阳区建国路88号',
    engineerName: '',
    amount: 280,
    status: 'pending_payment',
    createTime: '2023-11-21 10:30:00',
    description: '冰箱不制冷,需要检修'
  },
  {
    id: 2,
    orderNo: 'WX202311210002',
    customerName: '李四',
    customerPhone: '13800138001',
    serviceType: '水电维修',
    address: '北京市海淀区中关村大街1号',
    engineerName: '',
    amount: 350,
    quoteAmount: 350,
    status: 'pending_quote_review',
    createTime: '2023-11-21 11:15:00',
    description: '卫生间水管漏水',
    quoteTime: '2023-11-21 11:18:00'
  },
  {
    id: 9,
    orderNo: 'WX202311210009',
    customerName: '钱十一',
    customerPhone: '13800138008',
    serviceType: '家电维修',
    address: '北京市丰台区丽泽路18号',
    engineerName: '',
    amount: 420,
    status: 'pending',
    createTime: '2023-11-21 12:30:00',
    description: '空调不制冷'
  },
  {
    id: 3,
    orderNo: 'WX202311210003',
    customerName: '王五',
    customerPhone: '13800138002',
    serviceType: '家具维修',
    engineerName: '李工',
    amount: 180,
    status: 'pending_review',
    createTime: '2023-11-21 09:20:00'
  },
  {
    id: 4,
    orderNo: 'WX202311210004',
    customerName: '赵六',
    customerPhone: '13800138003',
    serviceType: '门窗维修',
    engineerName: '王工',
    amount: 420,
    status: 'processing',
    createTime: '2023-11-21 14:45:00'
  },
  {
    id: 5,
    orderNo: 'WX202311210005',
    customerName: '孙七',
    customerPhone: '13800138004',
    serviceType: '家电维修',
    engineerName: '张工',
    amount: 220,
    status: 'completed',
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

// 查看状态进度
const handleViewStatus = (row) => {
  currentOrder.value = {
    ...row,
    // 模拟状态时间数据，实际应该从后端获取
    statusTimes: {
      quoteReviewTime: row.quoteTime || row.createTime,
      paymentTime: row.status === 'pending_payment' ? null : (row.paidTime || row.createTime),
      paidTime: row.status === 'paid' ? (row.paidTime || row.createTime) : null,
      pendingTime: row.status === 'pending' ? row.createTime : null,
      acceptingTime: row.status === 'accepting' ? row.createTime : null,
      communicatingTime: row.status === 'communicating' ? row.createTime : null,
      processingTime: row.status === 'processing' ? row.createTime : null,
      reviewTime: row.status === 'pending_review' ? row.createTime : null,
      completedTime: row.status === 'completed' ? row.createTime : null
    }
  }
  statusDialogVisible.value = true
}

// 编辑核算金额
const handleEditAmount = (row) => {
  currentOrder.value = row
  editAmountForm.newAmount = row.amount
  editAmountForm.reason = ''
  editAmountDialogVisible.value = true
}

const handleConfirmEditAmount = async () => {
  if (!editAmountForm.newAmount) {
    ElMessage.warning('请输入核算金额')
    return
  }
  if (!editAmountForm.reason) {
    ElMessage.warning('请输入调整原因')
    return
  }
  
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    ElMessage.success('金额已更新，付款提醒已发送给客户')
    editAmountDialogVisible.value = false
    fetchOrderList()
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

// 发送催付提醒
const handleSendPaymentReminder = async (row) => {
  try {
    await ElMessageBox.confirm(
      `确定向客户 ${row.customerName} 发送付款提醒吗？`,
      '发送提醒',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'info'
      }
    )
    
    await new Promise(resolve => setTimeout(resolve, 500))
    ElMessage.success('付款提醒已发送')
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('发送失败')
    }
  }
}

// 分配工程师
const handleAssignEngineer = (row) => {
  currentOrder.value = row
  assignForm.engineerId = ''
  assignForm.remark = ''
  assignDialogVisible.value = true
}

const handleConfirmAssign = async () => {
  if (!assignForm.engineerId) {
    ElMessage.warning('请选择工程师')
    return
  }
  
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    ElMessage.success('工程师分配成功')
    assignDialogVisible.value = false
    fetchOrderList()
  } catch (error) {
    ElMessage.error('分配失败')
  }
}

// 查看接单池
const handleViewPool = (row) => {
  currentOrder.value = row
  poolDialogVisible.value = true
}

const handleSelectFromPool = async (engineer) => {
  try {
    await ElMessageBox.confirm(
      `确定选择工程师 ${engineer.name} 接单吗？`,
      '确认选择',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'info'
      }
    )
    
    await new Promise(resolve => setTimeout(resolve, 500))
    ElMessage.success('工程师选择成功')
    poolDialogVisible.value = false
    fetchOrderList()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('操作失败')
    }
  }
}

// 报价审核
const handleReviewQuote = (row) => {
  currentOrder.value = row
  reviewForm.comment = ''
  reviewDialogVisible.value = true
}

// 完工审核
const handleReviewCompletion = (row) => {
  currentOrder.value = row
  reviewForm.comment = ''
  reviewDialogVisible.value = true
}

// 对话框中点击通过
// const handleApproveInDialog = async () => {
//   if (!reviewForm.comment) {
//     ElMessage.warning('请填写审核意见')
//     return
//   }
  
//   try {

//     await new Promise(resolve => setTimeout(resolve, 500))
//     ElMessage.success('审核通过')
//     reviewDialogVisible.value = false
//     fetchOrderList()
//   } catch (error) {
//     ElMessage.error('操作失败')
//   }
// }

const handleApprove = async () => {
  if  (!reviewForm.comment) {
    ElMessage.warning('请填写审核意见')
    return
  }
  try {
    const response = await auditOrder(currentOrder.value.id, {
      auditResult: 1,
      auditRemark: reviewForm.comment
    })
    if (response.code === 200) {
      ElMessage.success('审核通过')
      reviewDialogVisible.value = false
      fetchOrderList()
    }
  } catch (error) {
    console.error('审核失败:', error)
    ElMessage.error(' 审核失败')
  }
}



// 对话框中点击驳回
const handleRejectInDialog = async () => {
  if (!reviewForm.comment) {
    ElMessage.warning('请填写驳回原因')
    return
  }
  
  try {
    // await new Promise(resolve => setTimeout(resolve, 500))
    const response = await auditOrder(currentOrder.value.id, {
      auditResult: 2,
      auditRemark: reviewForm.comment
    })
    if (response.code === 200) {
      ElMessage.success('已驳回')
      reviewDialogVisible.value = false
      fetchOrderList()
    }
  } catch (error) {
    console.error('驳回失败:', error)
    ElMessage.error(' 驳回失败')
  }
}

// 查看详情
const handleViewDetail = (row) => {
  router.push(`/orders/detail/${row.id}`)
}

// 变更状态
const handleChangeStatus = (row) => {
  currentOrder.value = row
  changeStatusForm.targetStatus = ''
  changeStatusForm.reason = ''
  changeStatusDialogVisible.value = true
}

const handleConfirmChangeStatus = async () => {
  if (!changeStatusForm.targetStatus) {
    ElMessage.warning('请选择目标状态')
    return
  }
  if (!changeStatusForm.reason) {
    ElMessage.warning('请输入变更原因')
    return
  }
  
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    ElMessage.success('状态变更成功')
    changeStatusDialogVisible.value = false
    fetchOrderList()
  } catch (error) {
    ElMessage.error('变更失败')
  }
}

// 批量处理
const handleBatchProcess = () => {
  if (selectedOrders.value.length === 0) {
    ElMessage.warning('请先选择订单')
    return
  }
  ElMessage.info('批量处理功能开发中...')
}

// 报价审核状态命令处理
const handleQuoteCommand = (command, row) => {
  switch (command) {
    case 'status':
      handleViewStatus(row)
      break
  }
}

// 待付款状态命令处理
const handlePaymentCommand = (command, row) => {
  switch (command) {
    case 'status':
      handleViewStatus(row)
      break
    case 'reminder':
      handleSendPaymentReminder(row)
      break
    case 'change':
      handleChangeStatus(row)
      break
  }
}

// 待接单状态命令处理
const handlePendingCommand = (command, row) => {
  switch (command) {
    case 'status':
      handleViewStatus(row)
      break
    case 'pool':
      handleViewPool(row)
      break
    case 'change':
      handleChangeStatus(row)
      break
  }
}

// 完工审核状态命令处理
const handleReviewCommand = (command, row) => {
  switch (command) {
    case 'status':
      handleViewStatus(row)
      break
  }
}

// 其他状态命令处理
const handleOtherCommand = (command, row) => {
  switch (command) {
    case 'status':
      handleViewStatus(row)
      break
    case 'change':
      handleChangeStatus(row)
      break
    case 'print':
      window.print()
      break
  }
}

onMounted(() => {
  fetchOrderList()
})
</script>

<style scoped lang="scss">
.order-status {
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
  
  .pool-info {
    margin-bottom: 20px;
  }
  
  .pool-engineers {
    :deep(.el-table) {
      font-size: 14px;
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

