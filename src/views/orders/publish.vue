<template>
  <div class="order-publish">
    <PageHeader title="平台发布订单" description="平台主动发布维修订单" />
    
    <el-card shadow="never">
      <el-form
        ref="formRef"
        :model="form"
        :rules="formRules"
        label-width="120px"
        style="max-width: 800px;"
      >
        <el-divider content-position="left">客户信息</el-divider>
        
        <el-form-item label="客户姓名" prop="customerName">
          <el-input v-model="form.customerName" placeholder="请输入客户姓名" />
        </el-form-item>
        
        <el-form-item label="联系电话" prop="customerPhone">
          <el-input v-model="form.customerPhone" placeholder="请输入联系电话" />
        </el-form-item>
        
        <el-form-item label="服务地址" prop="address">
          <el-input v-model="form.address" placeholder="请输入服务地址" />
        </el-form-item>
        
        <el-divider content-position="left">订单信息</el-divider>
        
        <el-form-item label="服务类型" prop="serviceType">
          <el-select v-model="form.serviceType" placeholder="请选择服务类型" style="width: 100%">
            <el-option label="家电维修" value="家电维修" />
            <el-option label="水电维修" value="水电维修" />
            <el-option label="家具维修" value="家具维修" />
            <el-option label="门窗维修" value="门窗维修" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="预约时间" prop="appointmentTime">
          <el-date-picker
            v-model="form.appointmentTime"
            type="datetime"
            placeholder="请选择预约时间"
            style="width: 100%"
            value-format="YYYY-MM-DD HH:mm:ss"
          />
        </el-form-item>
        
        <el-form-item label="问题描述" prop="description">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="4"
            placeholder="请描述需要维修的问题"
          />
        </el-form-item>
        
        <el-form-item label="订单金额" prop="amount">
          <el-input-number v-model="form.amount" :min="0" :precision="2" style="width: 100%" />
        </el-form-item>
        
        <el-form-item label="指派工程师" prop="engineerId">
          <el-select v-model="form.engineerId" placeholder="请选择工程师(可选)" clearable style="width: 100%">
            <el-option
              v-for="engineer in engineerList"
              :key="engineer.id"
              :label="`${engineer.name} - ${engineer.phone}`"
              :value="engineer.id"
            />
          </el-select>
        </el-form-item>
        
        <el-form-item label="备注">
          <el-input
            v-model="form.remark"
            type="textarea"
            :rows="3"
            placeholder="请输入备注信息"
          />
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary" @click="handleSubmit" :loading="loading">
            发布订单
          </el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import PageHeader from '@/components/PageHeader.vue'

const router = useRouter()

const loading = ref(false)
const formRef = ref(null)
const engineerList = ref([])

const form = reactive({
  customerName: '',
  customerPhone: '',
  address: '',
  serviceType: '',
  appointmentTime: '',
  description: '',
  amount: 0,
  engineerId: '',
  remark: ''
})

const formRules = {
  customerName: [{ required: true, message: '请输入客户姓名', trigger: 'blur' }],
  customerPhone: [
    { required: true, message: '请输入联系电话', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ],
  address: [{ required: true, message: '请输入服务地址', trigger: 'blur' }],
  serviceType: [{ required: true, message: '请选择服务类型', trigger: 'change' }],
  appointmentTime: [{ required: true, message: '请选择预约时间', trigger: 'change' }],
  description: [{ required: true, message: '请描述需要维修的问题', trigger: 'blur' }],
  amount: [{ required: true, message: '请输入订单金额', trigger: 'blur' }]
}

// 模拟工程师数据
const mockEngineers = [
  { id: 1, name: '张工', phone: '13800138001' },
  { id: 2, name: '李工', phone: '13800138002' },
  { id: 3, name: '王工', phone: '13800138003' },
  { id: 4, name: '刘工', phone: '13800138004' }
]

const fetchEngineerList = async () => {
  try {
    await new Promise(resolve => setTimeout(resolve, 300))
    engineerList.value = mockEngineers
  } catch (error) {
    console.error('获取工程师列表失败:', error)
  }
}

const handleSubmit = async () => {
  await formRef.value.validate()
  
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 1000))
    ElMessage.success('订单发布成功')
    router.push('/orders/list')
  } catch (error) {
    ElMessage.error('订单发布失败')
  } finally {
    loading.value = false
  }
}

const handleReset = () => {
  formRef.value.resetFields()
}

onMounted(() => {
  fetchEngineerList()
})
</script>

<style scoped lang="scss">
.order-publish {
  :deep(.el-divider__text) {
    font-weight: 600;
    color: #303133;
  }
}
</style>

