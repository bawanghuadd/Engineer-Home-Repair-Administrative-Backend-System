<template>
  <div class="customer-service-chat">
    <PageHeader title="在线客服" description="实时在线客服对话" />
    
    <el-card shadow="never">
      <el-row :gutter="20">
        <el-col :span="8">
          <div class="conversation-list">
            <el-input v-model="searchKeyword" placeholder="搜索会话" class="mb-20">
              <template #prefix>
                <el-icon><Search /></el-icon>
              </template>
            </el-input>
            <el-scrollbar height="600px">
              <div
                v-for="conv in conversationList"
                :key="conv.id"
                class="conversation-item"
                :class="{ active: currentConversation?.id === conv.id }"
                @click="handleSelectConversation(conv)"
              >
                <div class="conv-header">
                  <span class="conv-name">{{ conv.customerName }}</span>
                  <span class="conv-time">{{ formatTime(conv.lastMessageTime) }}</span>
                </div>
                <div class="conv-message">{{ conv.lastMessage }}</div>
                <el-badge v-if="conv.unreadCount" :value="conv.unreadCount" class="conv-badge" />
              </div>
            </el-scrollbar>
          </div>
        </el-col>
        
        <el-col :span="16">
          <div v-if="currentConversation" class="chat-panel">
            <div class="chat-header">
              <span>{{ currentConversation.customerName }}</span>
            </div>
            <el-scrollbar height="500px" class="chat-messages">
              <div
                v-for="msg in messages"
                :key="msg.id"
                class="message-item"
                :class="msg.isCustomer ? 'customer' : 'service'"
              >
                <div class="message-content">{{ msg.content }}</div>
                <div class="message-time">{{ formatTime(msg.time) }}</div>
              </div>
            </el-scrollbar>
            <div class="chat-input">
              <el-input
                v-model="messageInput"
                type="textarea"
                :rows="3"
                placeholder="输入消息..."
                @keyup.ctrl.enter="handleSendMessage"
              />
              <el-button type="primary" @click="handleSendMessage">发送</el-button>
            </div>
          </div>
          <el-empty v-else description="请选择一个会话" />
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import PageHeader from '@/components/PageHeader.vue'

const searchKeyword = ref('')
const conversationList = ref([])
const currentConversation = ref(null)
const messages = ref([])
const messageInput = ref('')

const mockConversations = [
  { id: 1, customerName: '张三', lastMessage: '我的订单什么时候能完成?', lastMessageTime: '2023-11-21 15:30:00', unreadCount: 2 },
  { id: 2, customerName: '李四', lastMessage: '工程师还没到', lastMessageTime: '2023-11-21 14:20:00', unreadCount: 0 }
]

const mockMessages = [
  { id: 1, content: '你好,我想咨询一下订单进度', isCustomer: true, time: '2023-11-21 15:25:00' },
  { id: 2, content: '您好,请提供您的订单编号', isCustomer: false, time: '2023-11-21 15:26:00' },
  { id: 3, content: 'WX202311210001', isCustomer: true, time: '2023-11-21 15:27:00' }
]

const formatTime = (time) => {
  return time ? time.substring(11, 16) : ''
}

const handleSelectConversation = (conv) => {
  currentConversation.value = conv
  messages.value = mockMessages
  conv.unreadCount = 0
}

const handleSendMessage = () => {
  if (!messageInput.value.trim()) {
    ElMessage.warning('请输入消息内容')
    return
  }
  messages.value.push({
    id: Date.now(),
    content: messageInput.value,
    isCustomer: false,
    time: new Date().toLocaleString()
  })
  messageInput.value = ''
}

onMounted(() => {
  conversationList.value = mockConversations
})
</script>

<style scoped lang="scss">
.conversation-list {
  border-right: 1px solid #eee;
  
  .conversation-item {
    padding: 15px;
    border-bottom: 1px solid #f0f0f0;
    cursor: pointer;
    position: relative;
    
    &:hover, &.active {
      background-color: #f5f7fa;
    }
    
    .conv-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 5px;
      
      .conv-name {
        font-weight: 600;
      }
      
      .conv-time {
        font-size: 12px;
        color: #909399;
      }
    }
    
    .conv-message {
      font-size: 14px;
      color: #606266;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    
    .conv-badge {
      position: absolute;
      right: 15px;
      top: 50%;
      transform: translateY(-50%);
    }
  }
}

.chat-panel {
  .chat-header {
    padding: 15px;
    border-bottom: 1px solid #eee;
    font-weight: 600;
  }
  
  .chat-messages {
    padding: 15px;
    
    .message-item {
      margin-bottom: 15px;
      
      &.customer {
        text-align: left;
        
        .message-content {
          background-color: #f0f0f0;
          display: inline-block;
          padding: 10px 15px;
          border-radius: 8px;
          max-width: 70%;
        }
      }
      
      &.service {
        text-align: right;
        
        .message-content {
          background-color: #409eff;
          color: white;
          display: inline-block;
          padding: 10px 15px;
          border-radius: 8px;
          max-width: 70%;
        }
      }
      
      .message-time {
        font-size: 12px;
        color: #909399;
        margin-top: 5px;
      }
    }
  }
  
  .chat-input {
    padding: 15px;
    border-top: 1px solid #eee;
    
    .el-button {
      margin-top: 10px;
      float: right;
    }
  }
}
</style>

