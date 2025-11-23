<template>
  <div class="system-permissions">
    <PageHeader title="权限设置" description="配置系统权限" />
    
    <el-card shadow="never">
      <el-button type="primary" @click="handleAdd" class="mb-20">
        <el-icon><Plus /></el-icon>
        新增权限
      </el-button>
      
      <el-table :data="permissionList" style="width: 100%" row-key="id" default-expand-all>
        <el-table-column prop="name" label="权限名称" min-width="200" />
        <el-table-column prop="code" label="权限标识" width="200" />
        <el-table-column prop="type" label="类型" width="100">
          <template #default="{ row }">
            <el-tag :type="row.type === 'menu' ? 'primary' : 'success'">
              {{ row.type === 'menu' ? '菜单' : '按钮' }}
            </el-tag>
          </template>
        </el-table-column>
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

const permissionList = ref([
  {
    id: 1,
    name: '订单管理',
    code: 'order',
    type: 'menu',
    children: [
      { id: 11, name: '订单列表', code: 'order:list', type: 'menu' },
      { id: 12, name: '新增订单', code: 'order:add', type: 'button' },
      { id: 13, name: '编辑订单', code: 'order:edit', type: 'button' }
    ]
  },
  {
    id: 2,
    name: '工程师管理',
    code: 'engineer',
    type: 'menu',
    children: [
      { id: 21, name: '工程师列表', code: 'engineer:list', type: 'menu' },
      { id: 22, name: '工程师审核', code: 'engineer:review', type: 'button' }
    ]
  }
])

const handleAdd = () => {
  ElMessage.info('新增权限功能开发中...')
}
</script>

