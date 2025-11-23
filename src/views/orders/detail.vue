<template>
  <div class="order-detail">
    <PageHeader title="订单详情" :description="`订单编号: ${orderInfo.orderNo}`">
      <template #extra>
        <el-button @click="$router.back()">
          <el-icon><ArrowLeft /></el-icon>
          返回
        </el-button>
      </template>
    </PageHeader>
    
    <el-row :gutter="20">
      <!-- 订单信息 -->
      <el-col :xs="24" :lg="16">
        <el-card shadow="never" class="mb-20">
          <template #header>
            <div class="card-header">
              <span class="title">订单信息</span>
              <el-tag :type="getOrderStatusType(orderInfo.status)">
                {{ getOrderStatusText(orderInfo.status) }}
              </el-tag>
            </div>
          </template>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="订单编号">{{ orderInfo.orderNo }}</el-descriptions-item>
            <el-descriptions-item label="订单状态">
              <el-tag :type="getOrderStatusType(orderInfo.status)">
                {{ getOrderStatusText(orderInfo.status) }}
              </el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="服务类型">{{ orderInfo.serviceType }}</el-descriptions-item>
            <el-descriptions-item label="订单金额">
              <span style="color: #f56c6c; font-weight: 600;">{{ formatMoney(orderInfo.amount) }}</span>
            </el-descriptions-item>
            <el-descriptions-item label="客户姓名">{{ orderInfo.customerName }}</el-descriptions-item>
            <el-descriptions-item label="联系电话">{{ orderInfo.customerPhone }}</el-descriptions-item>
            <el-descriptions-item label="服务地址" :span="2">{{ orderInfo.address }}</el-descriptions-item>
            <el-descriptions-item label="工程师">
              {{ orderInfo.engineerName || '未分配' }}
            </el-descriptions-item>
            <el-descriptions-item label="工程师电话">
              {{ orderInfo.engineerPhone || '-' }}
            </el-descriptions-item>
            <el-descriptions-item label="预约时间" :span="2">
              {{ formatDate(orderInfo.appointmentTime) }}
            </el-descriptions-item>
            <el-descriptions-item label="创建时间">
              {{ formatDate(orderInfo.createTime) }}
            </el-descriptions-item>
            <el-descriptions-item label="完成时间">
              {{ orderInfo.completeTime ? formatDate(orderInfo.completeTime) : '-' }}
            </el-descriptions-item>
            <el-descriptions-item label="问题描述" :span="2">
              {{ orderInfo.description }}
            </el-descriptions-item>
            <el-descriptions-item label="备注" :span="2">
              {{ orderInfo.remark || '-' }}
            </el-descriptions-item>
          </el-descriptions>
        </el-card>
        
        <!-- 服务流程 -->
        <el-card shadow="never">
          <template #header>
            <div class="card-header">
              <span class="title">服务流程</span>
            </div>
          </template>
          <OrderTimeline
            :current-status="orderInfo.status"
            :status-times="orderInfo.statusTimes || {}"
          />
        </el-card>
      </el-col>
      
      <!-- 操作面板 -->
      <el-col :xs="24" :lg="8">
        <el-card shadow="never" class="mb-20">
          <template #header>
            <div class="card-header">
              <span class="title">快捷操作</span>
            </div>
          </template>
          <div class="action-buttons">
            <el-button
              v-if="orderInfo.status === 'pending'"
              type="primary"
              style="width: 100%"
              @click="handleAssign"
            >
              <el-icon><User /></el-icon>
              分配工程师
            </el-button>
            <el-button
              v-if="['pending', 'accepted'].includes(orderInfo.status)"
              type="warning"
              style="width: 100%"
              @click="handleCancel"
            >
              <el-icon><Close /></el-icon>
              取消订单
            </el-button>
            <el-button
              v-if="orderInfo.status === 'completed'"
              type="success"
              style="width: 100%"
              @click="handleRefund"
            >
              <el-icon><RefreshLeft /></el-icon>
              申请退款
            </el-button>
            <el-button style="width: 100%" @click="handlePrint">
              <el-icon><Printer /></el-icon>
              打印订单
            </el-button>
          </div>
        </el-card>
        
        <!-- 评价信息 -->
        <el-card v-if="orderInfo.status === 'completed' && orderInfo.rating" shadow="never">
          <template #header>
            <div class="card-header">
              <span class="title">客户评价</span>
            </div>
          </template>
          <div class="rating-info">
            <el-rate v-model="orderInfo.rating" disabled show-score />
            <p class="rating-comment">{{ orderInfo.comment }}</p>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { formatDate, formatMoney, getOrderStatusText, getOrderStatusType } from '@/utils'
import { getEngineerOrderDetail } from '@/api/order'
import PageHeader from '@/components/PageHeader.vue'
import OrderTimeline from '@/components/OrderTimeline.vue'

const route = useRoute()

const orderInfo = ref({})

const fetchOrderDetail = async () => {
  try {
    const id = route.params.id
    if (!id) return
    
    const res = await getEngineerOrderDetail(id)
    if (res.code === 200) {
      orderInfo.value = res.data
    }
  } catch (error) {
    console.error('获取订单详情失败:', error)
    ElMessage.error('获取订单详情失败')
  }
}

const handleAssign = () => {
  ElMessage.info('分配工程师功能开发中...')
}

const handleCancel = () => {
  ElMessageBox.confirm('确定要取消该订单吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      ElMessage.success('订单已取消')
      orderInfo.value.status = 'cancelled'
    } catch (error) {
      ElMessage.error('取消失败')
    }
  }).catch(() => {})
}

const handleRefund = () => {
  ElMessageBox.confirm('确定要申请退款吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      ElMessage.success('退款申请已提交')
    } catch (error) {
      ElMessage.error('退款申请失败')
    }
  }).catch(() => {})
}

const handlePrint = () => {
  window.print()
}

onMounted(() => {
  fetchOrderDetail()
})
</script>

<style scoped lang="scss">
.order-detail {
  .action-buttons {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  
  .rating-info {
    .rating-comment {
      margin-top: 15px;
      padding: 10px;
      background-color: #f5f7fa;
      border-radius: 4px;
      color: #606266;
      line-height: 1.6;
    }
  }
}
</style>

