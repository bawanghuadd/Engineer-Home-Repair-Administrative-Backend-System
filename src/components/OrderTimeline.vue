<template>
  <div class="order-timeline">
    <div
      v-for="(item, index) in timelineData"
      :key="index"
      class="timeline-item"
      :class="{ 'is-active': item.active, 'is-completed': item.completed }"
    >
      <!-- 连接线 -->
      <div v-if="index < timelineData.length - 1" class="timeline-line"></div>
      
      <!-- 节点 -->
      <div class="timeline-node" :class="getNodeClass(item)">
        <!-- 自定义图标 -->
        <template v-if="item.icon">
          <el-icon :class="item.iconClass">
            <component :is="item.icon" />
          </el-icon>
        </template>
        
        <!-- 自定义颜色节点 -->
        <div
          v-else-if="item.color"
          class="node-circle"
          :style="{ backgroundColor: item.color }"
        ></div>
        
        <!-- 空心节点 -->
        <div
          v-else-if="item.hollow"
          class="node-circle node-hollow"
          :style="{ borderColor: item.borderColor || '#409EFF' }"
        ></div>
        
        <!-- 默认节点 -->
        <div v-else class="node-circle node-default"></div>
      </div>
      
      <!-- 内容 -->
      <div class="timeline-content">
        <div class="timeline-title">{{ item.title }}</div>
        <div class="timeline-time">{{ formatTime(item.time) }}</div>
        <div v-if="item.content" class="timeline-desc">{{ item.content }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { DocumentChecked, CircleCheck } from '@element-plus/icons-vue'
import { formatDate } from '@/utils'

const props = defineProps({
  // 时间线数据
  data: {
    type: Array,
    default: () => []
  },
  // 当前订单状态
  currentStatus: {
    type: String,
    default: ''
  },
  // 状态时间映射（从后端获取的状态变更时间）
  statusTimes: {
    type: Object,
    default: () => ({})
  }
})

// 订单状态流程定义
const statusFlow = [
  { status: 'pending_quote_review', title: '待审核(报价)', key: 'quoteReviewTime' },
  { status: 'pending_payment', title: '待付款', key: 'paymentTime' },
  { status: 'paid', title: '已付款', key: 'paidTime' },
  { status: 'pending', title: '待接单', key: 'pendingTime' },
  { status: 'accepting', title: '接单中', key: 'acceptingTime' },
  { status: 'communicating', title: '沟通中', key: 'communicatingTime' },
  { status: 'processing', title: '维修中', key: 'processingTime' },
  { status: 'pending_review', title: '待审核(完工)', key: 'reviewTime' },
  { status: 'completed', title: '已完成', key: 'completedTime' }
]

// 计算时间线数据
const timelineData = computed(() => {
  // 如果传入了自定义数据，直接使用
  if (props.data && props.data.length > 0) {
    return props.data.map((item, index) => ({
      ...item,
      active: index === props.data.length - 1,
      completed: index < props.data.length - 1
    }))
  }
  
  // 否则根据状态流程生成
  const currentStatusIndex = statusFlow.findIndex(s => s.status === props.currentStatus)
  
  // 如果当前状态不在流程中（如 cancelled, refunded），显示所有已完成的步骤
  const shouldShowAll = currentStatusIndex === -1
  
  return statusFlow.map((statusItem, index) => {
    const isCompleted = currentStatusIndex > index || (shouldShowAll && props.statusTimes[statusItem.key])
    const isActive = currentStatusIndex === index
    const isPending = currentStatusIndex < index && !shouldShowAll
    
    // 从状态时间映射中获取时间
    const time = props.statusTimes[statusItem.key] || props.statusTimes[statusItem.status] || null
    
    // 只显示已完成的、当前状态的、或有时间数据的步骤
    const shouldShow = isCompleted || isActive || time
    
    if (!shouldShow) {
      return null
    }
    
    return {
      title: statusItem.title,
      time: time,
      status: statusItem.status,
      completed: isCompleted,
      active: isActive,
      pending: isPending,
      // 根据状态设置节点样式
      ...getStatusNodeStyle(statusItem.status, isCompleted, isActive)
    }
  }).filter(item => item !== null) // 过滤掉 null 项
})

// 根据状态获取节点样式
function getStatusNodeStyle(status, completed, active) {
  const style = {}
  
  if (active) {
    // 当前状态使用绿色实心圆
    style.color = '#67C23A'
  } else if (completed) {
    // 已完成状态使用灰色实心圆
    style.color = '#C0C4CC'
  } else {
    // 未完成状态使用空心圆
    style.hollow = true
    style.borderColor = '#C0C4CC'
  }
  
  // 特殊状态使用图标
  if (status === 'pending_quote_review' || status === 'pending_review') {
    style.icon = DocumentChecked
    style.iconClass = 'icon-review'
  } else if (status === 'completed') {
    style.icon = CircleCheck
    style.iconClass = 'icon-completed'
  }
  
  return style
}

// 获取节点类名
function getNodeClass(item) {
  return {
    'node-active': item.active,
    'node-completed': item.completed,
    'node-pending': item.pending
  }
}

// 格式化时间
function formatTime(time) {
  if (!time) return ''
  return formatDate(time, 'YYYY-MM-DD HH:mm')
}
</script>

<style scoped lang="scss">
.order-timeline {
  padding: 10px 0;
}

.timeline-item {
  position: relative;
  display: flex;
  align-items: flex-start;
  padding-bottom: 20px;
  
  &:last-child {
    padding-bottom: 0;
    
    .timeline-line {
      display: none;
    }
  }
}

.timeline-line {
  position: absolute;
  left: 7px;
  top: 24px;
  width: 2px;
  height: calc(100% - 8px);
  background-color: #E4E7ED;
  z-index: 0;
}

.timeline-node {
  position: relative;
  z-index: 1;
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin-right: 12px;
  margin-top: 4px;
  
  .node-circle {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    
    &.node-default {
      background-color: #C0C4CC;
    }
    
    &.node-hollow {
      background-color: transparent;
      border: 2px solid;
    }
  }
  
  .el-icon {
    width: 16px;
    height: 16px;
    font-size: 16px;
    color: #409EFF;
    
    &.icon-review {
      color: #E6A23C;
    }
    
    &.icon-completed {
      color: #67C23A;
    }
  }
  
  &.node-active {
    .node-circle {
      background-color: #67C23A;
    }
  }
  
  &.node-completed {
    .node-circle {
      background-color: #C0C4CC;
    }
  }
  
  &.node-pending {
    .node-circle {
      background-color: transparent;
      border: 2px solid #C0C4CC;
    }
  }
}

.timeline-content {
  flex: 1;
  min-width: 0;
}

.timeline-title {
  font-size: 14px;
  color: #303133;
  line-height: 1.5;
  margin-bottom: 4px;
  
  .timeline-item.is-active & {
    color: #67C23A;
    font-weight: 500;
  }
  
  .timeline-item.is-completed & {
    color: #606266;
  }
}

.timeline-time {
  font-size: 12px;
  color: #909399;
  line-height: 1.5;
}

.timeline-desc {
  font-size: 12px;
  color: #909399;
  line-height: 1.5;
  margin-top: 4px;
}
</style>

