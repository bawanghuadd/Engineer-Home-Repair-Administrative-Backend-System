<template>
  <div class="platform-help-center">
    <PageHeader title="帮助中心" description="管理帮助文档" />
    
    <el-card shadow="never">
      <el-button type="primary" @click="handleAdd" class="mb-20">
        <el-icon><Plus /></el-icon>
        新增文档
      </el-button>
      
      <el-table :data="helpList" style="width: 100%" row-key="id" default-expand-all>
        <el-table-column prop="title" label="标题" min-width="200" />
        <el-table-column prop="category" label="分类" width="120" />
        <el-table-column prop="sort" label="排序" width="80" />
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

const helpList = ref([
  { id: 1, title: '如何下单', category: '常见问题', sort: 1 },
  { id: 2, title: '如何取消订单', category: '常见问题', sort: 2 }
])

const handleAdd = () => {
  ElMessage.info('新增文档功能开发中...')
}
</script>

