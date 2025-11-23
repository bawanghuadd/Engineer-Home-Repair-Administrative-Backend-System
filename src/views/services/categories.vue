<template>
  <div class="service-categories">
    <PageHeader title="维修品类" description="管理维修服务项目和定价">
      <template #extra>
        <el-button type="primary" @click="handleAdd">
          <el-icon><Plus /></el-icon>
          新增服务项目
        </el-button>
      </template>
    </PageHeader>
    
    <el-card shadow="never">
      <el-table v-loading="loading" :data="serviceList" style="width: 100%" row-key="id" default-expand-all>
        <el-table-column prop="name" label="服务名称" min-width="200" />
        <el-table-column prop="price" label="参考价格" width="120" align="right">
          <template #default="{ row }">
            {{ formatMoney(row.price) }}
          </template>
        </el-table-column>
        <el-table-column prop="unit" label="计价单位" width="100" />
        <el-table-column prop="description" label="服务说明" min-width="250" show-overflow-tooltip />
        <el-table-column prop="sort" label="排序" width="80" align="center" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-switch
              v-model="row.status"
              :active-value="1"
              :inactive-value="0"
              @change="handleStatusChange(row)"
            />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleEdit(row)">
              编辑
            </el-button>
            <el-button type="danger" link @click="handleDelete(row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    
    <!-- 新增/编辑对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="600px"
    >
      <el-form
        ref="formRef"
        :model="form"
        :rules="formRules"
        label-width="100px"
      >
        <el-form-item label="服务名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入服务名称" />
        </el-form-item>
        <el-form-item label="参考价格" prop="price">
          <el-input-number v-model="form.price" :min="0" :precision="2" style="width: 100%" />
        </el-form-item>
        <el-form-item label="计价单位" prop="unit">
          <el-input v-model="form.unit" placeholder="如:次、小时、平方米" />
        </el-form-item>
        <el-form-item label="服务说明" prop="description">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="4"
            placeholder="请输入服务说明"
          />
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="form.sort" :min="0" style="width: 100%" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { formatMoney } from '@/utils'
import PageHeader from '@/components/PageHeader.vue'

const loading = ref(false)
const serviceList = ref([])

const dialogVisible = ref(false)
const dialogTitle = computed(() => form.id ? '编辑服务项目' : '新增服务项目')
const formRef = ref(null)

const form = reactive({
  id: null,
  name: '',
  price: 0,
  unit: '',
  description: '',
  sort: 0
})

const formRules = {
  name: [{ required: true, message: '请输入服务名称', trigger: 'blur' }],
  price: [{ required: true, message: '请输入参考价格', trigger: 'blur' }],
  unit: [{ required: true, message: '请输入计价单位', trigger: 'blur' }]
}

// 模拟服务数据
const mockServices = [
  {
    id: 1,
    name: '家电维修',
    price: 0,
    unit: '',
    description: '家用电器维修服务',
    sort: 1,
    status: 1,
    children: [
      {
        id: 11,
        name: '冰箱维修',
        price: 150,
        unit: '次',
        description: '冰箱不制冷、漏水等问题维修',
        sort: 1,
        status: 1
      },
      {
        id: 12,
        name: '洗衣机维修',
        price: 120,
        unit: '次',
        description: '洗衣机不转、漏水等问题维修',
        sort: 2,
        status: 1
      },
      {
        id: 13,
        name: '空调维修',
        price: 180,
        unit: '次',
        description: '空调不制冷、漏水等问题维修',
        sort: 3,
        status: 1
      }
    ]
  },
  {
    id: 2,
    name: '水电维修',
    price: 0,
    unit: '',
    description: '水电安装维修服务',
    sort: 2,
    status: 1,
    children: [
      {
        id: 21,
        name: '水管维修',
        price: 100,
        unit: '次',
        description: '水管漏水、堵塞等问题维修',
        sort: 1,
        status: 1
      },
      {
        id: 22,
        name: '电路维修',
        price: 150,
        unit: '次',
        description: '电路故障、跳闸等问题维修',
        sort: 2,
        status: 1
      }
    ]
  },
  {
    id: 3,
    name: '家具维修',
    price: 0,
    unit: '',
    description: '家具安装维修服务',
    sort: 3,
    status: 1,
    children: [
      {
        id: 31,
        name: '家具安装',
        price: 80,
        unit: '件',
        description: '各类家具组装安装',
        sort: 1,
        status: 1
      },
      {
        id: 32,
        name: '家具维修',
        price: 100,
        unit: '次',
        description: '家具损坏、松动等问题维修',
        sort: 2,
        status: 1
      }
    ]
  }
]

const fetchServiceList = async () => {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    serviceList.value = mockServices
  } catch (error) {
    ElMessage.error('获取服务列表失败')
  } finally {
    loading.value = false
  }
}

const handleAdd = () => {
  Object.assign(form, {
    id: null,
    name: '',
    price: 0,
    unit: '',
    description: '',
    sort: 0
  })
  dialogVisible.value = true
}

const handleEdit = (row) => {
  Object.assign(form, {
    id: row.id,
    name: row.name,
    price: row.price,
    unit: row.unit,
    description: row.description,
    sort: row.sort
  })
  dialogVisible.value = true
}

const handleSubmit = async () => {
  await formRef.value.validate()
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    ElMessage.success(form.id ? '编辑成功' : '新增成功')
    dialogVisible.value = false
    fetchServiceList()
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该服务项目吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      ElMessage.success('删除成功')
      fetchServiceList()
    } catch (error) {
      ElMessage.error('删除失败')
    }
  }).catch(() => {})
}

const handleStatusChange = async (row) => {
  try {
    await new Promise(resolve => setTimeout(resolve, 300))
    ElMessage.success(`已${row.status ? '启用' : '禁用'}`)
  } catch (error) {
    ElMessage.error('操作失败')
    row.status = row.status ? 0 : 1
  }
}

onMounted(() => {
  fetchServiceList()
})
</script>

