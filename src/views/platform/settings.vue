<template>
  <div class="platform-settings">
    <PageHeader title="系统配置" description="配置系统参数" />
    
    <el-card shadow="never">
      <el-form :model="settings" label-width="200px" style="max-width: 800px;">
        <el-divider content-position="left">订单设置</el-divider>
        
        <el-form-item label="工程师订单取消时间">
          <el-input-number v-model="settings.cancelTime" :min="1" :max="60" />
          <span style="margin-left: 10px;">分钟</span>
        </el-form-item>
        
        <el-form-item label="订单自动完成时间">
          <el-input-number v-model="settings.autoCompleteTime" :min="1" :max="72" />
          <span style="margin-left: 10px;">小时</span>
        </el-form-item>
        
        <el-divider content-position="left">平台设置</el-divider>
        
        <el-form-item label="平台服务费率">
          <el-input-number v-model="settings.serviceFeeRate" :min="0" :max="100" :precision="2" />
          <span style="margin-left: 10px;">%</span>
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary" @click="handleSave">保存设置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'
import PageHeader from '@/components/PageHeader.vue'

const settings = reactive({
  cancelTime: 30,
  autoCompleteTime: 24,
  serviceFeeRate: 5
})

const handleSave = async () => {
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    ElMessage.success('保存成功')
  } catch (error) {
    ElMessage.error('保存失败')
  }
}
</script>

