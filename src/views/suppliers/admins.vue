<template>
  <div class="supplier-admins">
    <PageHeader title="供应商管理员" description="管理供应商的管理员账号" />
    
    <el-card shadow="never">
      <el-button type="primary" @click="handleAdd" class="mb-20">
        <el-icon><Plus /></el-icon>
        添加管理员
      </el-button>
      
      <el-table v-loading="loading" :data="adminList" style="width: 100%">
        <el-table-column prop="username" label="用户名" width="150" />
        <el-table-column prop="realName" label="真实姓名" width="120" />
        <el-table-column prop="phone" label="联系电话" width="130" />
        <el-table-column prop="email" label="邮箱" min-width="180" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-switch v-model="row.status" :active-value="1" :inactive-value="0" />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="100">
          <template #default="{ row }">
            <el-button type="danger" link @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import PageHeader from '@/components/PageHeader.vue'

const loading = ref(false)
const adminList = ref([])

const mockAdmins = [
  { id: 1, username: 'supplier_admin1', realName: '张经理', phone: '13800138001', email: 'admin1@supplier.com', status: 1 },
  { id: 2, username: 'supplier_admin2', realName: '李经理', phone: '13800138002', email: 'admin2@supplier.com', status: 1 }
]

const fetchAdminList = async () => {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    adminList.value = mockAdmins
  } finally {
    loading.value = false
  }
}

const handleAdd = () => {
  ElMessage.info('添加管理员功能开发中...')
}

const handleDelete = () => {
  ElMessage.info('删除管理员功能开发中...')
}

onMounted(() => {
  fetchAdminList()
})
</script>

