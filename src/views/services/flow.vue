<template>
  <div class="service-flow">
    <PageHeader title="服务流程" description="配置维修服务的流程节点" />
    
    <el-card shadow="never">
      <div class="flow-container">
        <el-button type="primary" @click="handleAddNode" class="mb-20">
          <el-icon><Plus /></el-icon>
          添加节点
        </el-button>
        
        <el-table :data="flowNodes" style="width: 100%">
          <el-table-column type="index" label="序号" width="60" />
          <el-table-column prop="name" label="节点名称" width="150" />
          <el-table-column prop="description" label="节点说明" min-width="250" />
          <el-table-column prop="required" label="是否必填" width="100">
            <template #default="{ row }">
              <el-tag :type="row.required ? 'success' : 'info'">
                {{ row.required ? '必填' : '选填' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="needPhoto" label="需要拍照" width="100">
            <template #default="{ row }">
              <el-tag :type="row.needPhoto ? 'success' : 'info'">
                {{ row.needPhoto ? '是' : '否' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="200" fixed="right">
            <template #default="{ row, $index }">
              <el-button
                type="primary"
                link
                :disabled="$index === 0"
                @click="handleMoveUp($index)"
              >
                上移
              </el-button>
              <el-button
                type="primary"
                link
                :disabled="$index === flowNodes.length - 1"
                @click="handleMoveDown($index)"
              >
                下移
              </el-button>
              <el-button type="primary" link @click="handleEdit(row, $index)">
                编辑
              </el-button>
              <el-button type="danger" link @click="handleDelete($index)">
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        
        <div class="save-btn-container">
          <el-button type="primary" size="large" @click="handleSave">
            <el-icon><Check /></el-icon>
            保存配置
          </el-button>
        </div>
      </div>
    </el-card>
    
    <!-- 新增/编辑节点对话框 -->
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
        <el-form-item label="节点名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入节点名称" />
        </el-form-item>
        <el-form-item label="节点说明" prop="description">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="3"
            placeholder="请输入节点说明"
          />
        </el-form-item>
        <el-form-item label="是否必填">
          <el-switch v-model="form.required" />
        </el-form-item>
        <el-form-item label="需要拍照">
          <el-switch v-model="form.needPhoto" />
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
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import PageHeader from '@/components/PageHeader.vue'

const flowNodes = ref([
  {
    name: '接单确认',
    description: '工程师确认接单',
    required: true,
    needPhoto: false
  },
  {
    name: '到达现场',
    description: '工程师到达客户现场',
    required: true,
    needPhoto: false
  },
  {
    name: '问题诊断',
    description: '诊断故障原因并拍照记录',
    required: true,
    needPhoto: true
  },
  {
    name: '开始维修',
    description: '开始进行维修作业',
    required: true,
    needPhoto: false
  },
  {
    name: '维修完成',
    description: '维修完成并拍照记录',
    required: true,
    needPhoto: true
  },
  {
    name: '客户验收',
    description: '客户确认维修结果',
    required: true,
    needPhoto: false
  }
])

const dialogVisible = ref(false)
const currentIndex = ref(-1)
const dialogTitle = computed(() => currentIndex.value === -1 ? '添加节点' : '编辑节点')
const formRef = ref(null)

const form = reactive({
  name: '',
  description: '',
  required: true,
  needPhoto: false
})

const formRules = {
  name: [{ required: true, message: '请输入节点名称', trigger: 'blur' }],
  description: [{ required: true, message: '请输入节点说明', trigger: 'blur' }]
}

const handleAddNode = () => {
  currentIndex.value = -1
  Object.assign(form, {
    name: '',
    description: '',
    required: true,
    needPhoto: false
  })
  dialogVisible.value = true
}

const handleEdit = (row, index) => {
  currentIndex.value = index
  Object.assign(form, {
    name: row.name,
    description: row.description,
    required: row.required,
    needPhoto: row.needPhoto
  })
  dialogVisible.value = true
}

const handleSubmit = async () => {
  await formRef.value.validate()
  
  const nodeData = {
    name: form.name,
    description: form.description,
    required: form.required,
    needPhoto: form.needPhoto
  }
  
  if (currentIndex.value === -1) {
    flowNodes.value.push(nodeData)
    ElMessage.success('添加成功')
  } else {
    flowNodes.value[currentIndex.value] = nodeData
    ElMessage.success('编辑成功')
  }
  
  dialogVisible.value = false
}

const handleDelete = (index) => {
  ElMessageBox.confirm('确定要删除该节点吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    flowNodes.value.splice(index, 1)
    ElMessage.success('删除成功')
  }).catch(() => {})
}

const handleMoveUp = (index) => {
  if (index > 0) {
    const temp = flowNodes.value[index]
    flowNodes.value[index] = flowNodes.value[index - 1]
    flowNodes.value[index - 1] = temp
  }
}

const handleMoveDown = (index) => {
  if (index < flowNodes.value.length - 1) {
    const temp = flowNodes.value[index]
    flowNodes.value[index] = flowNodes.value[index + 1]
    flowNodes.value[index + 1] = temp
  }
}

const handleSave = async () => {
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    ElMessage.success('保存成功')
  } catch (error) {
    ElMessage.error('保存失败')
  }
}
</script>

<style scoped lang="scss">
.service-flow {
  .flow-container {
    .save-btn-container {
      margin-top: 30px;
      text-align: center;
    }
  }
}
</style>

