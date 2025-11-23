<template>
  <div class="platform-announcements">
    <PageHeader title="平台公告" description="管理平台公告" />
    
    <el-card shadow="never">
      <el-button type="primary" @click="handleAdd" class="mb-20">
        <el-icon><Plus /></el-icon>
        发布公告
      </el-button>
      
      <el-table :data="announcementList" style="width: 100%">
        <el-table-column prop="title" label="标题" min-width="200" />
        <el-table-column prop="content" label="内容" min-width="300" show-overflow-tooltip />
        <el-table-column prop="isTop" label="置顶" width="80">
          <template #default="{ row }">
            <el-switch v-model="row.isTop" />
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="发布时间" width="160" />
        <el-table-column label="操作" width="150">
          <template #default="{ row }">
            <el-button type="primary" link>编辑</el-button>
            <el-button type="danger" link>删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import PageHeader from '@/components/PageHeader.vue'

const announcementList = ref([
  { id: 1, title: '平台升级公告', content: '平台将进行功能升级', isTop: true, createTime: '2023-11-20 10:00:00' }
])

const handleAdd = () => {
  ElMessage.info('发布公告功能开发中...')
}
</script>

