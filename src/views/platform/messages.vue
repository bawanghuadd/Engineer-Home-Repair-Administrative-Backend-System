<template>
  <div class="platform-messages">
    <PageHeader title="系统消息" description="发布系统消息" />
    
    <el-card shadow="never">
      <el-button type="primary" @click="handleAdd" class="mb-20">
        <el-icon><Plus /></el-icon>
        发布消息
      </el-button>
      
      <el-table :data="messageList" style="width: 100%">
        <el-table-column prop="title" label="标题" min-width="200" />
        <el-table-column prop="content" label="内容" min-width="300" show-overflow-tooltip />
        <el-table-column prop="type" label="类型" width="100">
          <template #default="{ row }">
            <el-tag>{{ row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="发布时间" width="160" />
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import PageHeader from '@/components/PageHeader.vue'

const messageList = ref([
  { id: 1, title: '系统维护通知', content: '系统将于今晚22:00进行维护', type: '通知', createTime: '2023-11-21 10:00:00' }
])

const handleAdd = () => {
  ElMessage.info('发布消息功能开发中...')
}
</script>

