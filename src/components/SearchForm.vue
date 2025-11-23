<template>
  <el-card class="search-form" shadow="never">
    <el-form :model="formData" :inline="true">
      <slot></slot>
      <el-form-item>
        <el-button type="primary" @click="handleSearch">
          <el-icon><Search /></el-icon>
          查询
        </el-button>
        <el-button @click="handleReset">
          <el-icon><Refresh /></el-icon>
          重置
        </el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script setup>
const props = defineProps({
  formData: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['search', 'reset'])

const handleSearch = () => {
  emit('search')
}

const handleReset = () => {
  emit('reset')
}
</script>

<style scoped lang="scss">
.search-form {
  margin-bottom: 20px;
  
  :deep(.el-card__body) {
    padding: 18px 20px;
  }
  
  :deep(.el-form-item) {
    margin-bottom: 0;
  }
}
</style>

