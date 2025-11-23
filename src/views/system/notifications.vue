<template>
  <div class="system-notifications">
    <PageHeader title="通知模板" description="配置系统通知消息模板" />
    
    <el-card shadow="never">
      <el-table v-loading="loading" :data="templateList" style="width: 100%">
        <el-table-column prop="name" label="模板名称" width="200" />
        <el-table-column prop="type" label="通知类型" width="120">
          <template #default="{ row }">
            <el-tag :type="getTypeColor(row.type)">{{ row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="content" label="模板内容" min-width="300" show-overflow-tooltip />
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
        <el-table-column label="操作" width="100" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleEdit(row)">
              编辑
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    
    <!-- 编辑对话框 -->
    <el-dialog
      v-model="dialogVisible"
      title="编辑通知模板"
      width="700px"
    >
      <el-form
        ref="formRef"
        :model="form"
        :rules="formRules"
        label-width="100px"
      >
        <el-form-item label="模板名称">
          <el-input v-model="form.name" disabled />
        </el-form-item>
        <el-form-item label="通知类型">
          <el-tag :type="getTypeColor(form.type)">{{ form.type }}</el-tag>
        </el-form-item>
        <el-form-item label="模板内容" prop="content">
          <el-input
            v-model="form.content"
            type="textarea"
            :rows="6"
            placeholder="请输入模板内容"
          />
          <div class="template-tips">
            <p>可用变量:</p>
            <ul>
              <li>{customerName} - 客户姓名</li>
              <li>{orderNo} - 订单编号</li>
              <li>{engineerName} - 工程师姓名</li>
              <li>{serviceTime} - 服务时间</li>
              <li>{address} - 服务地址</li>
            </ul>
          </div>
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
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import PageHeader from '@/components/PageHeader.vue'

const loading = ref(false)
const templateList = ref([])

const dialogVisible = ref(false)
const formRef = ref(null)

const form = reactive({
  id: null,
  name: '',
  type: '',
  content: ''
})

const formRules = {
  content: [{ required: true, message: '请输入模板内容', trigger: 'blur' }]
}

// 模拟通知模板数据
const mockTemplates = [
  {
    id: 1,
    name: '订单创建通知',
    type: '短信',
    content: '尊敬的{customerName},您的订单{orderNo}已创建成功,我们将尽快为您安排工程师。',
    status: 1
  },
  {
    id: 2,
    name: '工程师派单通知',
    type: '短信',
    content: '{engineerName}您好,您有新的订单{orderNo},服务时间:{serviceTime},服务地址:{address},请及时处理。',
    status: 1
  },
  {
    id: 3,
    name: '订单完成通知',
    type: '短信',
    content: '尊敬的{customerName},您的订单{orderNo}已完成,感谢您的使用,期待再次为您服务。',
    status: 1
  },
  {
    id: 4,
    name: '订单取消通知',
    type: '短信',
    content: '尊敬的{customerName},您的订单{orderNo}已取消,如有疑问请联系客服。',
    status: 1
  },
  {
    id: 5,
    name: '订单提醒',
    type: '站内信',
    content: '您有新的订单待处理,订单编号:{orderNo}',
    status: 1
  },
  {
    id: 6,
    name: '工程师接单提醒',
    type: '站内信',
    content: '工程师{engineerName}已接单,订单编号:{orderNo}',
    status: 1
  }
]

const getTypeColor = (type) => {
  const colorMap = {
    '短信': 'primary',
    '站内信': 'success',
    '邮件': 'warning'
  }
  return colorMap[type] || 'info'
}

const fetchTemplateList = async () => {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    templateList.value = mockTemplates
  } catch (error) {
    ElMessage.error('获取模板列表失败')
  } finally {
    loading.value = false
  }
}

const handleEdit = (row) => {
  Object.assign(form, {
    id: row.id,
    name: row.name,
    type: row.type,
    content: row.content
  })
  dialogVisible.value = true
}

const handleSubmit = async () => {
  await formRef.value.validate()
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    ElMessage.success('编辑成功')
    dialogVisible.value = false
    fetchTemplateList()
  } catch (error) {
    ElMessage.error('编辑失败')
  }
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
  fetchTemplateList()
})
</script>

<style scoped lang="scss">
.system-notifications {
  .template-tips {
    margin-top: 10px;
    padding: 10px;
    background-color: #f5f7fa;
    border-radius: 4px;
    font-size: 12px;
    color: #606266;
    
    p {
      margin: 0 0 5px 0;
      font-weight: 600;
    }
    
    ul {
      margin: 0;
      padding-left: 20px;
      
      li {
        line-height: 1.8;
      }
    }
  }
}
</style>

